# Research: Physical AI & Humanoid Robotics Digital Textbook

**Feature**: `001-robotics-textbook-spec`
**Date**: 2025-12-09
**Status**: Complete

## Technology Decisions

### 1. Docusaurus Version Selection

**Decision**: Docusaurus v3.6.x (latest stable)

**Rationale**:
- Docusaurus v2 is now in maintenance mode; v3 is the active development branch
- v3 offers improved MDX support, better TypeScript integration, and faster builds
- The specification mentioned "Docusaurus v2" but v3 is backward compatible and recommended
- v3 uses React 18 with improved performance

**Alternatives Considered**:
- Docusaurus v2.4.x: Stable but no new features; maintenance only
- GitBook: SaaS dependency; less customizable
- MkDocs: Python-based; doesn't support MDX/JSX components

**Migration Path**: None needed; starting fresh with v3

---

### 2. Node.js Version

**Decision**: Node.js 20.x LTS

**Rationale**:
- Long-term support until April 2026
- Required by Docusaurus v3.x
- Native fetch API, better ESM support
- Aligns with constitution requirement for LTS versions

**Alternatives Considered**:
- Node.js 18.x: Supported but older; EOL sooner
- Node.js 22.x: Current but not LTS yet

---

### 3. Package Manager

**Decision**: pnpm 9.x

**Rationale**:
- Faster installs via content-addressable storage
- Strict dependency resolution prevents phantom dependencies
- Better disk space efficiency
- Constitution lists pnpm as preferred

**Alternatives Considered**:
- npm: Universal but slower; larger node_modules
- yarn: Good but pnpm has better monorepo support

---

### 4. GitHub Actions Workflow

**Decision**: Official `actions/deploy-pages@v4` for deployment

**Rationale**:
- Native GitHub Pages integration
- No external tokens required
- Artifact-based deployment is atomic
- Better error handling than `gh-pages` npm package

**Alternatives Considered**:
- `gh-pages` npm package: Works but requires PAT token
- Custom script: More maintenance burden

---

### 5. MDX Linting

**Decision**: `remark-lint` + `eslint-plugin-mdx`

**Rationale**:
- remark-lint validates Markdown structure
- eslint-plugin-mdx validates JSX within MDX
- Both integrate with existing tooling
- Can be run in CI

**Alternatives Considered**:
- markdownlint only: Doesn't validate JSX
- Manual review: Not scalable

---

### 6. Link Checking

**Decision**: `docusaurus-plugin-broken-link` (built-in) + `lychee` for external

**Rationale**:
- Docusaurus has built-in broken link detection during build
- lychee is fast Rust-based external link checker
- Can run in CI without rate limiting issues

**Alternatives Considered**:
- markdown-link-check: Slower; Node-based
- linkinator: Good but heavier

---

### 7. i18n Configuration

**Decision**: Docusaurus built-in i18n with `ur` (Urdu) locale placeholder

**Rationale**:
- Native Docusaurus feature; no external dependencies
- Supports RTL languages natively
- Can add translations incrementally
- Constitution requires Urdu placeholder

**Configuration**:
```js
i18n: {
  defaultLocale: 'en',
  locales: ['en', 'ur'],
  localeConfigs: {
    ur: { label: 'اردو', direction: 'rtl' }
  }
}
```

---

### 8. RAG Indexer Approach

**Decision**: Custom Node.js script using `gray-matter` + `unified`

**Rationale**:
- gray-matter extracts YAML frontmatter
- unified/remark parses MDX content
- Can output to JSON for vector database ingestion
- No external service dependencies for Phase 1

**Alternatives Considered**:
- LlamaIndex: Overkill for initial indexing
- LangChain: Not needed until actual RAG implementation

---

### 9. Ask Chapter Widget

**Decision**: Placeholder React component with mock search

**Rationale**:
- Phase 1 focus is scaffold and content, not full RAG
- Placeholder demonstrates intent for judges
- Can be replaced with real implementation later
- Keeps scope manageable

**Implementation**:
- Static component showing search UI
- Searches local history/ folder (client-side mock)
- Returns "RAG integration coming soon" for real queries

---

## Resolved Clarifications

| Original Question | Resolution |
|-------------------|------------|
| Docusaurus v2 vs v3 | Use v3.6.x (v2 in maintenance mode) |
| Testing framework | Docusaurus built-in + custom scripts |
| USD asset placeholders | Create empty directories; actual assets deferred |
| GPU requirements | Document as prerequisite; provide placeholder notebooks |

## Dependencies Summary

| Dependency | Version | Purpose |
|------------|---------|---------|
| @docusaurus/core | ^3.6.0 | Site framework |
| @docusaurus/preset-classic | ^3.6.0 | Default theme/plugins |
| react | ^18.0.0 | UI framework |
| react-dom | ^18.0.0 | React DOM |
| prism-react-renderer | ^2.0.0 | Syntax highlighting |
| gray-matter | ^4.0.3 | Frontmatter parsing |
| lychee | latest | Link checking (CI) |
