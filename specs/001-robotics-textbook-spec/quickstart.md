# Quickstart: Physical AI & Humanoid Robotics Digital Textbook

Get the textbook site running locally in under 5 minutes.

## Prerequisites

- **Node.js**: 20.x LTS ([download](https://nodejs.org/))
- **pnpm**: 9.x (`npm install -g pnpm`)
- **Git**: Any recent version

Verify installation:
```bash
node --version   # Should show v20.x.x
pnpm --version   # Should show 9.x.x
git --version    # Any version is fine
```

---

## Quick Setup

### 1. Clone the Repository

```bash
git clone https://github.com/<username>/robotics-textbook.git
cd robotics-textbook
```

### 2. Install Dependencies

```bash
pnpm install
```

This will install all dependencies and create `pnpm-lock.yaml`.

### 3. Start Development Server

```bash
pnpm start
```

The site will open automatically at `http://localhost:3000`.

---

## Common Commands

| Command | Description |
|---------|-------------|
| `pnpm start` | Start development server with hot reload |
| `pnpm build` | Build production static site to `build/` |
| `pnpm serve` | Serve production build locally |
| `pnpm run lint` | Run ESLint on all files |
| `pnpm run link-check` | Check for broken links |
| `pnpm run extract:rag` | Extract content for RAG indexing |

---

## Creating Content

### New Chapter

1. Create an MDX file in the appropriate module directory:
   ```bash
   touch docs/module-1-ros2/02-my-chapter.mdx
   ```

2. Add required frontmatter:
   ```mdx
   ---
   title: "My Chapter Title"
   id: "my-chapter"
   order: 2
   author: "Your Name"
   created_by_agent: false
   src_prompt_id: "null"
   date: "2025-12-09"
   sidebar_position: 2
   ---

   # My Chapter Title

   Your content here...
   ```

3. Save and the development server will hot-reload.

### Adding Images

1. Place images in `static/images/{module-id}/`:
   ```bash
   cp my-diagram.svg static/images/module-1/
   ```

2. Reference in MDX:
   ```mdx
   ![Architecture diagram](/images/module-1/my-diagram.svg)
   ```

3. Images must be ≤ 1MB. Use WebP for photos, SVG for diagrams.

### Adding Code Examples

Use fenced code blocks with language identifier:

````mdx
```python
import rclpy
from rclpy.node import Node

class MyNode(Node):
    def __init__(self):
        super().__init__('my_node')
```
````

---

## Project Structure

```
robotics-textbook/
├── docs/                    # MDX content (modules and chapters)
├── src/
│   ├── components/          # Custom React components
│   ├── pages/               # Custom pages (homepage)
│   └── css/                 # Custom styles
├── static/
│   ├── images/              # Image assets
│   └── usd-assets/          # 3D USD files (placeholder)
├── i18n/                    # Internationalization
├── scripts/                 # Build/extraction scripts
├── docusaurus.config.ts     # Site configuration
├── sidebars.ts              # Navigation structure
└── package.json             # Dependencies and scripts
```

---

## Frontmatter Reference

Every MDX file requires this frontmatter:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Page title |
| `id` | string | Yes | Unique identifier (kebab-case) |
| `order` | integer | Yes | Sort order in module |
| `author` | string | Yes | Author name |
| `created_by_agent` | boolean | Yes | `true` if AI-generated |
| `src_prompt_id` | string | Yes | PHR ID if AI-generated, else `"null"` |
| `date` | string | Yes | Creation date (YYYY-MM-DD) |
| `sidebar_position` | integer | Yes | Sidebar order |

---

## Building for Production

```bash
# Build static site
pnpm build

# Test production build locally
pnpm serve

# The build output is in ./build/
```

---

## Deployment

The site automatically deploys to GitHub Pages when you push to `main`:

```bash
git add -A
git commit -m "docs(chapter): add new chapter on topic"
git push origin main
```

CI will run lint, build, and deploy. Check the Actions tab for status.

---

## Troubleshooting

### Build fails with "broken links"

Run link check locally to identify issues:
```bash
pnpm run link-check
```

Fix any broken internal links before committing.

### MDX syntax error

Check for:
- Unclosed JSX tags
- Invalid frontmatter YAML
- Unescaped special characters in JSX

### Development server won't start

1. Clear cache: `rm -rf .docusaurus node_modules/.cache`
2. Reinstall: `pnpm install`
3. Restart: `pnpm start`

---

## Next Steps

- Read the [Specification](./spec.md) for full requirements
- Review the [Implementation Plan](./plan.md) for milestones
- Check [Data Model](./data-model.md) for content structure
- See [RAG Schema](./contracts/rag-schema.json) for indexing format
