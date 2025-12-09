#!/usr/bin/env node
/**
 * RAG Content Indexer for Physical AI & Humanoid Robotics Textbook
 *
 * Extracts content from MDX files and generates JSON for RAG integration.
 *
 * Usage:
 *   node scripts/indexer/index.mjs [input-path] [output-path]
 *
 * Example:
 *   node scripts/indexer/index.mjs docs/ output/rag-index.json
 */

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from 'fs';
import { join, dirname, basename, extname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Parse YAML frontmatter from MDX content
 * @param {string} content - MDX file content
 * @returns {{ frontmatter: object, body: string }}
 */
function parseFrontmatter(content) {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return { frontmatter: {}, body: content };
  }

  const frontmatterStr = match[1];
  const body = match[2];

  // Simple YAML parser (for basic key-value pairs)
  const frontmatter = {};
  frontmatterStr.split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();

      // Remove quotes
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }

      // Parse booleans
      if (value === 'true') value = true;
      else if (value === 'false') value = false;
      // Parse numbers
      else if (!isNaN(value) && value !== '') value = Number(value);

      frontmatter[key] = value;
    }
  });

  return { frontmatter, body };
}

/**
 * Extract text sections from MDX body
 * @param {string} body - MDX body content
 * @returns {Array<{ heading: string, content: string }>}
 */
function extractSections(body) {
  const sections = [];
  const headingRegex = /^##\s+(.+)$/gm;
  const parts = body.split(headingRegex);

  // First part is content before any H2
  if (parts[0].trim()) {
    sections.push({
      heading: 'Introduction',
      content: cleanContent(parts[0])
    });
  }

  // Process heading-content pairs
  for (let i = 1; i < parts.length; i += 2) {
    const heading = parts[i];
    const content = parts[i + 1] || '';
    sections.push({
      heading: heading.trim(),
      content: cleanContent(content)
    });
  }

  return sections;
}

/**
 * Clean MDX content (remove JSX, code blocks metadata, etc.)
 * @param {string} content - Raw content
 * @returns {string}
 */
function cleanContent(content) {
  return content
    // Remove JSX/HTML tags
    .replace(/<[^>]+>/g, '')
    // Remove code block language identifiers
    .replace(/```\w+\n/g, '```\n')
    // Remove import statements
    .replace(/^import\s+.+$/gm, '')
    // Remove export statements
    .replace(/^export\s+.+$/gm, '')
    // Normalize whitespace
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Process a single MDX file
 * @param {string} filePath - Path to MDX file
 * @returns {Array<object>} RAG documents
 */
function processMdxFile(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  const { frontmatter, body } = parseFrontmatter(content);
  const sections = extractSections(body);

  const documents = sections.map((section, index) => ({
    id: `${frontmatter.id || basename(filePath, '.mdx')}-${index}`,
    chapter: frontmatter.title || basename(filePath, '.mdx'),
    section: section.heading,
    text: section.content.slice(0, 10000), // Limit to ~2000 tokens
    metadata: {
      author: frontmatter.author || 'Unknown',
      created_by_agent: frontmatter.created_by_agent || false,
      src_prompt_id: frontmatter.src_prompt_id || null,
      date: frontmatter.date || new Date().toISOString().split('T')[0],
      source_file: filePath
    },
    timestamp: new Date().toISOString()
  }));

  return documents;
}

/**
 * Recursively find all MDX files
 * @param {string} dir - Directory to search
 * @returns {string[]} Array of file paths
 */
function findMdxFiles(dir) {
  const files = [];

  if (!existsSync(dir)) {
    return files;
  }

  const entries = readdirSync(dir);

  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      files.push(...findMdxFiles(fullPath));
    } else if (extname(entry) === '.mdx') {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Main function
 */
function main() {
  const args = process.argv.slice(2);
  const inputPath = args[0] || 'docs';
  const outputPath = args[1] || 'output/rag-index.json';

  console.log(`RAG Content Indexer`);
  console.log(`==================`);
  console.log(`Input:  ${inputPath}`);
  console.log(`Output: ${outputPath}`);
  console.log();

  // Find all MDX files
  const mdxFiles = findMdxFiles(inputPath);
  console.log(`Found ${mdxFiles.length} MDX files`);

  // Process each file
  const allDocuments = [];
  for (const file of mdxFiles) {
    try {
      const docs = processMdxFile(file);
      allDocuments.push(...docs);
      console.log(`  Processed: ${file} (${docs.length} sections)`);
    } catch (error) {
      console.error(`  Error processing ${file}: ${error.message}`);
    }
  }

  // Ensure output directory exists
  const outputDir = dirname(outputPath);
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  // Write output
  const output = {
    version: '1.0.0',
    generated: new Date().toISOString(),
    total_documents: allDocuments.length,
    documents: allDocuments
  };

  writeFileSync(outputPath, JSON.stringify(output, null, 2));
  console.log();
  console.log(`Generated ${allDocuments.length} documents`);
  console.log(`Output written to: ${outputPath}`);
}

main();
