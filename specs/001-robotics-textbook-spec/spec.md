# Feature Specification: Physical AI & Humanoid Robotics Digital Textbook

**Feature Branch**: `001-robotics-textbook-spec`
**Created**: 2025-12-09
**Status**: Draft
**Input**: User description: "Create a precise specification document for a textbook project targeting Docusaurus v2 + Spec-Kit-Plus templates with future RAG chatbot integration."

---

## 1. Project Overview

The Physical AI & Humanoid Robotics Digital Textbook is an interactive, web-based educational resource built on Docusaurus v2 that covers the fundamentals and advanced topics of physical AI systems, humanoid robotics, simulation environments, and vision-language-action models. The textbook is designed for self-paced learning with modular content organization, rich multimedia assets (images, 3D USD assets, Jupyter notebooks, code examples), and is architected from the ground up to support future RAG (Retrieval-Augmented Generation) chatbot integration for intelligent Q&A capabilities. Content follows strict provenance tracking with metadata headers enabling both human and AI-assisted content management.

---

## 2. Learning Objectives

Upon completion of this textbook, learners will be able to:

- **ROS2 Fundamentals**: Understand Robot Operating System 2 architecture, nodes, topics, services, and actions
- **Simulation Mastery**: Design, configure, and execute robot simulations using industry-standard tools
- **NVIDIA Isaac Integration**: Leverage Isaac Sim/Lab for high-fidelity physics simulation and synthetic data generation
- **VLA Models**: Comprehend Vision-Language-Action architectures and their application in robotics
- **End-to-End Pipelines**: Build complete robotics workflows from perception to action
- **Capstone Skills**: Apply integrated knowledge to design and simulate a humanoid robot system
- **Best Practices**: Follow industry-standard coding, documentation, and safety practices in robotics development

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse and Read Textbook Content (Priority: P1)

A learner visits the textbook website to read educational content about humanoid robotics. They navigate through modules sequentially or jump to specific topics using the sidebar navigation. Content loads quickly and renders correctly with code syntax highlighting, images, and interactive elements.

**Why this priority**: Core value proposition - without readable content, the textbook has no purpose.

**Independent Test**: Can be fully tested by navigating to any chapter URL and verifying content renders with proper formatting, images load, and code blocks have syntax highlighting.

**Acceptance Scenarios**:

1. **Given** a learner on the homepage, **When** they click "Getting Started", **Then** they see the introductory content with proper formatting within 2 seconds
2. **Given** a learner reading Module 1, **When** they click a code example, **Then** the code displays with syntax highlighting and a copy button
3. **Given** a learner on any page, **When** they use sidebar navigation, **Then** they can reach any other section within 2 clicks

---

### User Story 2 - Build and Deploy Site (Priority: P2)

A contributor or maintainer clones the repository and builds the Docusaurus site locally or via CI/CD. The build process completes successfully, all links are validated, and the site deploys to GitHub Pages automatically on merge to main.

**Why this priority**: Essential for content delivery and contributor workflow - without build/deploy, content cannot reach learners.

**Independent Test**: Can be tested by running `pnpm install && pnpm build` and verifying zero errors, then checking GitHub Pages deployment after merge.

**Acceptance Scenarios**:

1. **Given** a fresh clone of the repository, **When** running `pnpm install && pnpm build`, **Then** the build completes with zero errors within 5 minutes
2. **Given** a PR with valid content, **When** CI runs, **Then** lint and build jobs pass before merge is allowed
3. **Given** a merged PR to main, **When** CI completes, **Then** the site is live on GitHub Pages within 10 minutes

---

### User Story 3 - Content Authoring with Provenance (Priority: P3)

A content author (human or AI agent) creates new textbook content following the MDX format and frontmatter requirements. The content includes proper metadata for provenance tracking (author, creation date, agent flag, source prompt ID).

**Why this priority**: Enables content growth and maintains traceability for AI-assisted authoring.

**Independent Test**: Can be tested by creating a new MDX file with required frontmatter and verifying it builds successfully and metadata is accessible.

**Acceptance Scenarios**:

1. **Given** an author creating new content, **When** they save an MDX file with valid frontmatter, **Then** the build succeeds and frontmatter is preserved
2. **Given** AI-generated content, **When** `created_by_agent: true` is set, **Then** the source prompt ID is also present and non-empty
3. **Given** any content file, **When** inspected, **Then** it contains all required frontmatter fields (title, id, order, author, created_by_agent, date)

---

### User Story 4 - RAG Bot Content Indexing (Priority: P4)

A future RAG chatbot system indexes the textbook content for intelligent Q&A. The system extracts text, code blocks, and metadata from MDX files into a structured format suitable for vector embedding and retrieval.

**Why this priority**: Enables future intelligent assistant capabilities but not required for initial launch.

**Independent Test**: Can be tested by running an extraction script on MDX files and verifying output matches the defined RAG schema.

**Acceptance Scenarios**:

1. **Given** an MDX file with content, **When** the extractor runs, **Then** plain text is extracted with frontmatter as context metadata
2. **Given** an MDX file with code blocks, **When** the extractor runs, **Then** code snippets are indexed separately with language tags
3. **Given** extracted content, **When** formatted as JSON, **Then** it conforms to the RAG schema (id, chapter, section, text, code_snippet, images, timestamp)

---

### Edge Cases

- What happens when an MDX file has missing frontmatter fields? → Build should warn but not fail; missing fields default to "unknown"
- How does the system handle broken internal links? → CI link-check fails the build, preventing deployment
- What happens when images exceed 1MB size limit? → Build warns; documentation specifies optimization requirements
- How does the system handle non-ASCII characters (Urdu content)? → UTF-8 encoding is enforced; i18n framework handles RTL text

---

## 3. Site Structure

### Docusaurus Folder Structure

```
robotics-textbook/
├── docs/                          # Main content directory
│   ├── getting-started/
│   │   ├── index.mdx              # /getting-started
│   │   ├── prerequisites.mdx
│   │   └── environment-setup.mdx
│   ├── module-1-ros2/
│   │   ├── index.mdx              # /module-1-ros2
│   │   ├── 01-introduction.mdx
│   │   ├── 02-nodes-topics.mdx
│   │   ├── 03-services-actions.mdx
│   │   └── 04-launch-files.mdx
│   ├── module-2-simulation/
│   │   ├── index.mdx              # /module-2-simulation
│   │   ├── 01-gazebo-basics.mdx
│   │   ├── 02-urdf-models.mdx
│   │   └── 03-sensor-simulation.mdx
│   ├── module-3-isaac/
│   │   ├── index.mdx              # /module-3-isaac
│   │   ├── 01-isaac-sim-intro.mdx
│   │   ├── 02-isaac-lab.mdx
│   │   └── 03-synthetic-data.mdx
│   ├── module-4-vla/
│   │   ├── index.mdx              # /module-4-vla
│   │   ├── 01-vision-models.mdx
│   │   ├── 02-language-grounding.mdx
│   │   └── 03-action-policies.mdx
│   ├── capstone/
│   │   ├── index.mdx              # /capstone
│   │   ├── project-overview.mdx
│   │   └── submission-guide.mdx
│   └── appendices/
│       ├── index.mdx              # /appendices
│       ├── glossary.mdx
│       ├── references.mdx
│       └── troubleshooting.mdx
├── static/
│   ├── images/                    # Image assets (≤1MB each)
│   │   ├── module-1/
│   │   ├── module-2/
│   │   ├── module-3/
│   │   └── module-4/
│   ├── usd-assets/                # 3D USD files for Isaac
│   │   ├── robots/
│   │   └── environments/
│   └── downloads/                 # Downloadable resources
├── src/
│   ├── components/                # Custom React components
│   ├── pages/
│   │   └── index.tsx              # Homepage (/)
│   └── css/
├── notebooks/                     # Jupyter notebooks
│   ├── module-1/
│   ├── module-2/
│   ├── module-3/
│   └── module-4/
├── code/                          # Standalone code examples
│   ├── module-1/
│   ├── module-2/
│   ├── module-3/
│   └── module-4/
├── i18n/
│   └── ur/                        # Urdu translations (placeholder)
│       └── docusaurus-plugin-content-docs/
├── docusaurus.config.js
├── sidebars.js
├── package.json
└── pnpm-lock.yaml
```

### Route List

| Route | Description |
|-------|-------------|
| `/` | Homepage with course overview and navigation |
| `/getting-started` | Prerequisites and environment setup |
| `/module-1-ros2` | ROS2 fundamentals module |
| `/module-2-simulation` | Robot simulation module |
| `/module-3-isaac` | NVIDIA Isaac integration module |
| `/module-4-vla` | Vision-Language-Action models module |
| `/capstone` | Capstone project guidelines |
| `/appendices` | Glossary, references, troubleshooting |

---

## 4. Content Format Rules

### MDX Usage

All content files MUST use MDX format (`.mdx` extension) to enable:
- Standard Markdown syntax
- JSX component embedding
- Import statements for custom components
- Code block enhancements (syntax highlighting, line numbers, copy button)

### Required Frontmatter Fields

Every MDX file MUST include the following frontmatter:

```yaml
---
title: "Chapter Title"                    # Display title
id: "module-1-intro"                      # Unique identifier (kebab-case)
order: 1                                  # Sort order within section
author: "Author Name"                     # Human author or "AI Assistant"
created_by_agent: false                   # true if AI-generated
src_prompt_id: "null"                     # PHR ID if AI-generated, else "null"
date: "2025-12-09"                        # Creation date (ISO 8601)
sidebar_position: 1                       # Docusaurus sidebar ordering
---
```

### Content Guidelines

- **Headings**: Use H2 (`##`) for main sections, H3 (`###`) for subsections
- **Code Blocks**: Always specify language (```python, ```bash, ```yaml)
- **Images**: Use relative paths from `/static/images/`
- **Links**: Use relative paths for internal links; absolute for external
- **Admonitions**: Use Docusaurus admonitions (:::note, :::tip, :::warning, :::danger)

---

## 5. Metadata & Assets

### Asset Specifications

| Asset Type | Location | Formats | Size Limit | Naming Convention |
|------------|----------|---------|------------|-------------------|
| Images | `/static/images/{module}/` | PNG, JPG, WebP, SVG | ≤1MB | `{topic}-{descriptor}.{ext}` |
| USD Assets | `/static/usd-assets/` | USD, USDA, USDC | ≤50MB | `{robot/env}-{name}.usd` |
| Notebooks | `/notebooks/{module}/` | .ipynb | ≤5MB | `{##}-{topic}.ipynb` |
| Code | `/code/{module}/` | .py, .cpp, .yaml, .launch | ≤100KB | `{topic}_{example}.{ext}` |

### Image Optimization Requirements

- Maximum dimensions: 1920x1080 pixels
- Preferred format: WebP for photographs, SVG for diagrams
- All images MUST include alt text in MDX
- Use descriptive filenames (not `image1.png`)

### Per-Module Asset Structure

Each module MUST have corresponding directories:
- `static/images/module-{n}/`
- `notebooks/module-{n}/`
- `code/module-{n}/`

---

## 6. CI & Publishing

### GitHub Actions Workflow

**Trigger Events**:
- `push` to `main` branch → Full build + deploy
- `pull_request` to `main` → Build + test (no deploy)

**Workflow Steps**:

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Lint MDX
        run: pnpm run lint:mdx

      - name: Check links
        run: pnpm run link-check

      - name: Build site
        run: pnpm build

      - name: Upload artifact
        if: github.event_name == 'push'
        uses: actions/upload-pages-artifact@v3
        with:
          path: build

  deploy:
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    needs: build-and-test
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Test Steps

1. **MDX Lint** (`pnpm run lint:mdx`): Validates MDX syntax and frontmatter
2. **Link Check** (`pnpm run link-check`): Validates all internal and external links
3. **Build** (`pnpm build`): Full Docusaurus production build

---

## 7. RAG Bot Specifications

### Indexable Artifact Formats

**MDX Processing Pipeline**:
1. Parse MDX file → Extract frontmatter as metadata context
2. Convert MDX body → Plain text (strip JSX, preserve structure)
3. Extract code blocks → Index separately with language tags
4. Extract image references → Store paths for multimodal indexing

### RAG Schema

```json
{
  "id": "string",              // Unique document ID (frontmatter.id + chunk index)
  "chapter": "string",         // Module/chapter identifier
  "section": "string",         // Section heading
  "text": "string",            // Plain text content (max 2000 tokens per chunk)
  "code_snippet": {
    "language": "string",      // Programming language
    "code": "string",          // Raw code content
    "description": "string"    // Preceding paragraph context
  },
  "images": [
    {
      "path": "string",        // Relative path to image
      "alt": "string"          // Alt text for context
    }
  ],
  "metadata": {
    "author": "string",
    "created_by_agent": "boolean",
    "src_prompt_id": "string",
    "date": "string"
  },
  "timestamp": "string"        // ISO 8601 indexing timestamp
}
```

### Extraction Rules

- **Text Chunking**: Split at H2 boundaries; max 2000 tokens per chunk
- **Code Preservation**: Keep code blocks intact; link to surrounding context
- **Frontmatter Context**: Include in every chunk for retrieval context
- **Image References**: Extract path and alt text; enable multimodal search

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Site MUST build successfully with `pnpm build` command
- **FR-002**: Site MUST serve locally with `pnpm start` command
- **FR-003**: All internal links MUST resolve without 404 errors
- **FR-004**: All MDX files MUST include required frontmatter fields
- **FR-005**: All images MUST be under 1MB and include alt text
- **FR-006**: Navigation sidebar MUST reflect document structure automatically
- **FR-007**: Code blocks MUST render with syntax highlighting and copy button
- **FR-008**: Site MUST deploy to GitHub Pages on merge to main
- **FR-009**: i18n framework MUST be configured with Urdu locale placeholder
- **FR-010**: Content MUST be extractable to RAG-compatible JSON format

### Key Entities

- **Module**: Top-level content grouping (e.g., Module 1: ROS2)
- **Chapter**: Individual MDX document within a module
- **Asset**: Supporting file (image, notebook, code, USD)
- **Frontmatter**: YAML metadata block in each MDX file
- **RAG Document**: Indexed content chunk with metadata

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Fresh clone builds successfully in under 5 minutes on standard hardware
- **SC-002**: All pages load in under 3 seconds on standard broadband connection
- **SC-003**: 100% of internal links pass automated link checking
- **SC-004**: Chapter 1 content produces valid RAG-indexable JSON with all schema fields
- **SC-005**: CI pipeline completes (lint + build + deploy) in under 10 minutes
- **SC-006**: Site is accessible at documented GitHub Pages URL after deployment
- **SC-007**: All code examples render with syntax highlighting for their declared language
- **SC-008**: Sidebar navigation reflects all modules and chapters without manual configuration

---

## 8. Acceptance Criteria (Measurable)

For this specification to be considered complete:

1. **Build Success**: `pnpm install && pnpm build` completes with exit code 0
2. **Chapter 1 Exists**: `docs/module-1-ros2/01-introduction.mdx` exists with valid frontmatter
3. **Frontmatter Valid**: Chapter 1 contains all required frontmatter fields
4. **RAG Extraction**: Running extraction on Chapter 1 produces JSON matching RAG schema
5. **Link Check Passes**: Zero broken links reported by link-check tool
6. **CI Green**: GitHub Actions workflow passes on PR to main

---

## Assumptions

- Node.js 20.x LTS is available in all environments
- GitHub repository has Pages enabled with Actions as source
- Contributors have basic familiarity with Markdown and Git
- NVIDIA Isaac content assumes readers have access to compatible GPU hardware
- Urdu translations will be added incrementally after initial English content
