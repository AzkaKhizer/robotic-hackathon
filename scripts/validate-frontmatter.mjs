#!/usr/bin/env node
/**
 * Frontmatter Validator for Physical AI & Humanoid Robotics Textbook
 *
 * Validates that all MDX files have required frontmatter fields.
 *
 * Usage:
 *   node scripts/validate-frontmatter.mjs [docs-path]
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, extname } from 'path';

const REQUIRED_FIELDS = [
  'title',
  'id',
  'order',
  'author',
  'created_by_agent',
  'date',
  'sidebar_position'
];

const CONDITIONAL_FIELDS = {
  src_prompt_id: (fm) => fm.created_by_agent === true
};

/**
 * Parse YAML frontmatter
 */
function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;

  const frontmatter = {};
  match[1].split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();
      if (value.startsWith('"')) value = value.slice(1, -1);
      if (value === 'true') value = true;
      else if (value === 'false') value = false;
      frontmatter[key] = value;
    }
  });

  return frontmatter;
}

/**
 * Find MDX files recursively
 */
function findMdxFiles(dir) {
  const files = [];
  if (!existsSync(dir)) return files;

  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      files.push(...findMdxFiles(fullPath));
    } else if (extname(entry) === '.mdx') {
      files.push(fullPath);
    }
  }
  return files;
}

/**
 * Validate a single file
 */
function validateFile(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  const frontmatter = parseFrontmatter(content);
  const errors = [];

  if (!frontmatter) {
    return { valid: false, errors: ['No frontmatter found'] };
  }

  // Check required fields
  for (const field of REQUIRED_FIELDS) {
    if (frontmatter[field] === undefined) {
      errors.push(`Missing required field: ${field}`);
    }
  }

  // Check conditional fields
  for (const [field, condition] of Object.entries(CONDITIONAL_FIELDS)) {
    if (condition(frontmatter) && !frontmatter[field]) {
      errors.push(`Missing conditional field: ${field}`);
    }
  }

  return { valid: errors.length === 0, errors, frontmatter };
}

/**
 * Main
 */
function main() {
  const docsPath = process.argv[2] || 'docs';
  const mdxFiles = findMdxFiles(docsPath);

  console.log('Frontmatter Validator');
  console.log('====================');
  console.log(`Checking ${mdxFiles.length} files...\n`);

  let validCount = 0;
  let invalidCount = 0;

  for (const file of mdxFiles) {
    const result = validateFile(file);
    if (result.valid) {
      console.log(`✓ ${file}`);
      validCount++;
    } else {
      console.log(`✗ ${file}`);
      result.errors.forEach(e => console.log(`    - ${e}`));
      invalidCount++;
    }
  }

  console.log(`\nResults: ${validCount} valid, ${invalidCount} invalid`);
  process.exit(invalidCount > 0 ? 1 : 0);
}

main();
