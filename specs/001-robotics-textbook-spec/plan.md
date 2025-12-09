# Implementation Plan: Physical AI & Humanoid Robotics Digital Textbook

**Branch**: `001-robotics-textbook-spec` | **Date**: 2025-12-09 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-robotics-textbook-spec/spec.md`

## Summary

Build a Docusaurus v3-based digital textbook for Physical AI & Humanoid Robotics education. Phase 1 focuses on repository scaffold, CI/CD pipeline with GitHub Pages deployment, and seed content for the first 3 chapters (Introduction, ROS2 Fundamentals, Simulation Intro). The architecture supports future RAG chatbot integration through structured frontmatter and a content indexing pipeline.

## Technical Context

**Language/Version**: TypeScript 5.x / JavaScript ES2022
**Runtime**: Node.js 20.x LTS
**Primary Dependencies**: Docusaurus 3.6.x, React 18.x, pnpm 9.x
**Storage**: File-based (MDX content, JSON manifests)
**Testing**: Docusaurus built-in checks, lychee link checker, ESLint
**Target Platform**: Static web (GitHub Pages), browsers (Chrome, Firefox, Safari, Edge)
**Project Type**: Static documentation site (Docusaurus)
**Performance Goals**: < 3s page load, < 5min build time
**Constraints**: Images ≤ 1MB, total bundle < 50MB, offline-capable via PWA (future)
**Scale/Scope**: 4 modules, ~20 chapters, ~100 pages

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Reproducible Environment | ✅ PASS | Node.js 20.x LTS, pnpm, lockfile committed |
| II. Repository & Branching | ✅ PASS | Using `main` branch, Conventional Commits |
| III. Testing & CI | ✅ PASS | GitHub Actions with lint, build, link-check |
| IV. Security & Safety | ✅ PASS | No secrets in repo; .env in .gitignore |
| V. Content Provenance | ✅ PASS | Frontmatter with author, created_by_agent, src_prompt_id |
| VI. Licensing & Metadata | ✅ PASS | CC BY-SA 4.0 + MIT dual license planned |
| VII. Deployment | ✅ PASS | GitHub Pages via actions/deploy-pages |
| VIII. Accessibility & Localization | ✅ PASS | i18n enabled with Urdu placeholder |
| IX. Acceptance Criteria | ✅ PASS | Build, serve, Chapter 1 exist requirements |

**Gate Status**: ✅ ALL GATES PASS - Proceed to implementation

## Project Structure

### Documentation (this feature)

```text
specs/001-robotics-textbook-spec/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Technology decisions
├── data-model.md        # Content entity model
├── quickstart.md        # Developer setup guide
├── contracts/           # API/schema contracts
│   └── rag-schema.json  # RAG indexing schema
├── checklists/
│   └── requirements.md  # Quality checklist
└── manifest.json        # Routes and assets manifest
```

### Source Code (repository root - Docusaurus structure)

```text
robotics-textbook/                    # Docusaurus project root
├── docs/                             # MDX content
│   ├── getting-started/
│   │   └── index.mdx
│   ├── module-1-ros2/
│   │   ├── index.mdx
│   │   └── 01-introduction.mdx
│   └── module-2-simulation/
│       ├── index.mdx
│       └── 01-gazebo-basics.mdx
├── src/
│   ├── components/
│   │   └── AskChapterWidget/         # Placeholder RAG widget
│   ├── pages/
│   │   └── index.tsx                 # Homepage
│   └── css/
│       └── custom.css
├── static/
│   ├── images/
│   │   ├── module-1/
│   │   └── module-2/
│   └── usd-assets/                   # Placeholder directories
├── i18n/
│   └── ur/                           # Urdu locale placeholder
├── scripts/
│   └── extract-rag.js                # RAG content extractor
├── .github/
│   └── workflows/
│       └── deploy.yml                # CI/CD workflow
├── docusaurus.config.ts
├── sidebars.ts
├── package.json
├── pnpm-lock.yaml
├── LICENSE                           # Dual license file
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── README.md
```

**Structure Decision**: Docusaurus standard structure with custom scripts directory for RAG tooling. Content in `/docs/`, components in `/src/components/`.

## Complexity Tracking

> No complexity violations detected. All implementations use standard Docusaurus patterns.

| Aspect | Complexity Level | Justification |
|--------|------------------|---------------|
| Framework | Low | Standard Docusaurus preset-classic |
| CI/CD | Low | Official GitHub Actions deployment |
| Content | Low | Standard MDX with frontmatter |
| RAG Prep | Low | File-based JSON extraction |

---

## Phase 1 Milestones

### M1: Repository Scaffold & Tooling

**Timebox**: 2 hours
**Responsible**: Claude Code
**Dependencies**: None

**Tasks**:
1. Initialize Docusaurus project with TypeScript
2. Configure pnpm and install dependencies
3. Set up project structure per spec
4. Create placeholder directories for assets
5. Add LICENSE, CONTRIBUTING.md, CODE_OF_CONDUCT.md
6. Configure i18n with Urdu placeholder
7. Initial commit with scaffold

**Deliverables**:
- `package.json` with all dependencies
- `pnpm-lock.yaml`
- `docusaurus.config.ts` with i18n
- `sidebars.ts` with module structure
- `README.md` with setup instructions
- Placeholder directories created

**Commands**:
```bash
npx create-docusaurus@latest robotics-textbook classic --typescript
cd robotics-textbook
pnpm install
# Configure docusaurus.config.ts
git add -A
git commit -m "feat(scaffold): initialize Docusaurus project with TypeScript"
```

**Success Criteria**:
- `pnpm install` completes without errors
- `pnpm start` serves site on localhost
- Directory structure matches spec

---

### M2: CI, Build, and GitHub Pages Deployment

**Timebox**: 1.5 hours
**Responsible**: Claude Code
**Dependencies**: M1 complete

**Tasks**:
1. Create GitHub Actions workflow file
2. Configure lint job (ESLint + MDX)
3. Configure build job
4. Configure link-check job
5. Configure GitHub Pages deployment
6. Test workflow locally with `act` (optional)
7. Push and verify deployment

**Deliverables**:
- `.github/workflows/deploy.yml`
- ESLint configuration (`.eslintrc.js`)
- Link checker configuration
- `package.json` scripts updated

**Commands**:
```bash
mkdir -p .github/workflows
# Create deploy.yml
pnpm add -D eslint eslint-plugin-mdx
# Configure ESLint
pnpm run lint
pnpm build
git add -A
git commit -m "ci(deploy): add GitHub Actions workflow for Pages deployment"
git push origin main
```

**Success Criteria**:
- CI workflow triggers on push/PR
- Lint job passes
- Build job passes
- Site deploys to GitHub Pages URL

---

### M3: Seed Content - First 3 Chapters

**Timebox**: 3 hours
**Responsible**: Claude Code + Human review
**Dependencies**: M2 complete

**Tasks**:
1. Create Getting Started (Chapter 0) content
2. Create Module 1 index and Introduction (Chapter 1)
3. Create Module 2 index and Gazebo Basics (Chapter 2)
4. Add frontmatter to all MDX files
5. Add placeholder images (diagrams)
6. Create AskChapterWidget placeholder component
7. Integrate widget into chapter pages

**Deliverables**:
- `docs/getting-started/index.mdx`
- `docs/module-1-ros2/index.mdx`
- `docs/module-1-ros2/01-introduction.mdx`
- `docs/module-2-simulation/index.mdx`
- `docs/module-2-simulation/01-gazebo-basics.mdx`
- `src/components/AskChapterWidget/index.tsx`
- Placeholder images in `static/images/`

**Commands**:
```bash
# Create content files with proper frontmatter
# Add AskChapterWidget component
pnpm build
pnpm run link-check
git add -A
git commit -m "docs(content): add seed content for chapters 0-2 with provenance metadata"
```

**Success Criteria**:
- All 5 MDX files have valid frontmatter
- Build succeeds with no errors
- Link check passes
- Widget renders on chapter pages

---

### M4: Content Metadata and Indexer Prep

**Timebox**: 1.5 hours
**Responsible**: Claude Code
**Dependencies**: M3 complete

**Tasks**:
1. Create RAG extraction script
2. Validate frontmatter schema
3. Generate sample RAG output JSON
4. Update manifest.json with actual routes
5. Document indexer in README
6. Create history/ structure verification

**Deliverables**:
- `scripts/extract-rag.js`
- `contracts/rag-schema.json` (JSON Schema)
- `sample-rag-output.json` (example extraction)
- Updated `manifest.json`
- README section on RAG preparation

**Commands**:
```bash
mkdir -p scripts contracts
# Create extraction script
node scripts/extract-rag.js docs/module-1-ros2/01-introduction.mdx
# Verify output matches schema
git add -A
git commit -m "feat(rag): add content extraction script and schema for future chatbot"
```

**Success Criteria**:
- Extraction script runs without errors
- Output JSON matches RAG schema
- All frontmatter fields extracted correctly
- history/ folder structure exists

---

## Risk Analysis

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| **R1**: Docusaurus v3 breaking changes | Low | Medium | Pin exact versions; test upgrades in separate branch |
| **R2**: Large USD assets exceed GitHub limits | Medium | High | Use Git LFS or external hosting; Phase 1 uses placeholders only |
| **R3**: GitHub Pages deployment fails | Low | High | Test workflow with `act` locally; have `gh-pages` npm fallback |
| **R4**: MDX syntax errors break build | Medium | Medium | Add pre-commit hooks; comprehensive linting |
| **R5**: i18n RTL (Urdu) rendering issues | Medium | Low | Test RTL layout early; use Docusaurus RTL documentation |

---

## Minimum Viable Demo (90 seconds)

**Demo Flow for Judges**:

1. **[0:00-0:15]** Show GitHub repository with clean structure and passing CI badge
2. **[0:15-0:30]** Open live GitHub Pages URL - homepage loads with navigation
3. **[0:30-0:50]** Navigate through 3 chapters: Getting Started → ROS2 Intro → Simulation
4. **[0:50-1:10]** Show frontmatter metadata in one chapter (provenance tracking)
5. **[1:10-1:20]** Demonstrate AskChapterWidget placeholder - type question, show mock response
6. **[1:20-1:30]** Show RAG extraction JSON output in terminal (future-ready)

**Demo Artifacts**:
- Live URL: `https://<username>.github.io/robotics-textbook/`
- 3 fully-rendered chapters with syntax highlighting
- Working sidebar navigation
- Visible content provenance metadata
- AskChapterWidget placeholder showing "RAG integration coming soon"

---

## Next Steps After Phase 1

1. Run `/sp.tasks` to generate detailed task list
2. Implement M1-M4 in sequence
3. Merge to `main` for deployment
4. Verify GitHub Pages live URL
5. Prepare demo for judges
