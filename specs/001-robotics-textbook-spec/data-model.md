# Data Model: Physical AI & Humanoid Robotics Digital Textbook

**Feature**: `001-robotics-textbook-spec`
**Date**: 2025-12-09

## Overview

This document defines the data entities, their relationships, and validation rules for the digital textbook system. The model is file-based, using MDX files with YAML frontmatter as the primary data store.

---

## Entities

### 1. Module

A top-level content grouping representing a major topic area.

**Attributes**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Unique identifier (kebab-case, e.g., `module-1-ros2`) |
| title | string | Yes | Display title (e.g., "ROS2 Fundamentals") |
| order | integer | Yes | Sort order in sidebar (1-based) |
| description | string | No | Brief module description |

**Location**: `docs/{module-id}/index.mdx`

**Relationships**:
- Contains many **Chapters**
- Has many **Assets** (images, notebooks, code)

---

### 2. Chapter

An individual content page within a module.

**Attributes**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Unique identifier (kebab-case) |
| title | string | Yes | Chapter title |
| order | integer | Yes | Sort order within module |
| sidebar_position | integer | Yes | Docusaurus sidebar ordering |
| author | string | Yes | Content author name |
| created_by_agent | boolean | Yes | Whether AI-generated |
| src_prompt_id | string | Conditional | PHR ID if `created_by_agent: true` |
| date | date | Yes | Creation date (ISO 8601) |

**Location**: `docs/{module-id}/{order}-{slug}.mdx`

**Validation Rules**:
- `id` must be unique across all chapters
- `order` must be unique within module
- If `created_by_agent: true`, then `src_prompt_id` must be non-null
- `date` must be valid ISO 8601 date

**Relationships**:
- Belongs to one **Module**
- Contains many **Sections** (H2 headings)
- References many **Assets**
- Produces many **RAG Documents** when indexed

---

### 3. Asset

Supporting files for content (images, notebooks, code examples).

**Attributes**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| path | string | Yes | Relative path from repository root |
| type | enum | Yes | One of: `image`, `notebook`, `code`, `usd` |
| format | string | Yes | File extension (png, svg, ipynb, py, etc.) |
| size_bytes | integer | Computed | File size in bytes |
| alt_text | string | Conditional | Required for images |
| module | string | Yes | Parent module ID |

**Location by Type**:
- Images: `static/images/{module-id}/`
- Notebooks: `notebooks/{module-id}/`
- Code: `code/{module-id}/`
- USD: `static/usd-assets/{category}/`

**Validation Rules**:
- Images must be ≤ 1MB
- Notebooks must be ≤ 5MB
- Code files must be ≤ 100KB
- USD files must be ≤ 50MB
- Images must have `alt_text` when referenced in MDX

---

### 4. RAG Document

An indexed content chunk for retrieval-augmented generation.

**Attributes**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | `{chapter-id}-{chunk-index}` |
| chapter | string | Yes | Parent chapter ID |
| section | string | Yes | H2 section heading |
| text | string | Yes | Plain text content (≤ 2000 tokens) |
| code_snippet | object | No | Extracted code block |
| images | array | No | Image references in chunk |
| metadata | object | Yes | Frontmatter from source chapter |
| timestamp | datetime | Yes | Indexing timestamp (ISO 8601) |

**Derived From**: Chapter MDX files
**Storage**: JSON files in output directory

**Validation Rules**:
- `text` must be ≤ 2000 tokens (approximately 8000 characters)
- `metadata` must include: author, created_by_agent, date
- `timestamp` must be valid ISO 8601 datetime

---

### 5. Frontmatter

YAML metadata block at the top of each MDX file.

**Required Fields** (all chapters):
```yaml
---
title: string           # Display title
id: string              # Unique identifier
order: integer          # Sort order
author: string          # Author name
created_by_agent: boolean
src_prompt_id: string   # PHR ID or "null"
date: string            # ISO 8601 date
sidebar_position: integer
---
```

**Optional Fields**:
```yaml
---
description: string     # SEO description
keywords: array         # SEO keywords
image: string           # Social preview image
hide_title: boolean     # Hide H1 on page
---
```

---

## Entity Relationship Diagram

```
┌─────────────┐
│   Module    │
│─────────────│
│ id          │
│ title       │
│ order       │
└──────┬──────┘
       │ 1:N
       ▼
┌─────────────┐         ┌─────────────┐
│   Chapter   │────────▶│    Asset    │
│─────────────│  N:M    │─────────────│
│ id          │         │ path        │
│ title       │         │ type        │
│ frontmatter │         │ format      │
└──────┬──────┘         └─────────────┘
       │ 1:N
       ▼
┌─────────────┐
│ RAG Document│
│─────────────│
│ id          │
│ text        │
│ metadata    │
└─────────────┘
```

---

## State Transitions

### Chapter Lifecycle

```
[Draft] ──publish──▶ [Published] ──archive──▶ [Archived]
   │                      │
   └──────update──────────┘
```

| State | Description | Visibility |
|-------|-------------|------------|
| Draft | Work in progress | Development only |
| Published | Live on site | Public |
| Archived | Deprecated content | Hidden from nav |

### RAG Document Lifecycle

```
[Pending] ──extract──▶ [Indexed] ──reindex──▶ [Indexed]
                           │
                       invalidate
                           │
                           ▼
                      [Stale] ──reindex──▶ [Indexed]
```

---

## Validation Schema (JSON Schema)

See `contracts/rag-schema.json` for the complete JSON Schema definition of RAG documents.

### Frontmatter Validation

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["title", "id", "order", "author", "created_by_agent", "date", "sidebar_position"],
  "properties": {
    "title": { "type": "string", "minLength": 1 },
    "id": { "type": "string", "pattern": "^[a-z0-9-]+$" },
    "order": { "type": "integer", "minimum": 1 },
    "author": { "type": "string", "minLength": 1 },
    "created_by_agent": { "type": "boolean" },
    "src_prompt_id": { "type": ["string", "null"] },
    "date": { "type": "string", "format": "date" },
    "sidebar_position": { "type": "integer", "minimum": 1 }
  },
  "if": {
    "properties": { "created_by_agent": { "const": true } }
  },
  "then": {
    "properties": { "src_prompt_id": { "type": "string", "minLength": 1 } }
  }
}
```
