<!--
  SYNC IMPACT REPORT
  ==================
  Version change: 0.0.0 → 1.0.0 (MAJOR - initial constitution)

  Added Principles:
  - I. Reproducible Environment
  - II. Repository & Branching
  - III. Testing & CI
  - IV. Security & Safety
  - V. Content Provenance
  - VI. Licensing & Metadata
  - VII. Deployment
  - VIII. Accessibility & Localization
  - IX. Acceptance Criteria

  Added Sections:
  - Technology Stack (Docusaurus v2, Node.js LTS)
  - Development Workflow (Conventional Commits, GitHub Actions)
  - Governance (amendment procedure, versioning)

  Templates Status:
  - .specify/templates/plan-template.md: ✅ Compatible (Constitution Check section exists)
  - .specify/templates/spec-template.md: ✅ Compatible (requirements structure aligned)
  - .specify/templates/tasks-template.md: ✅ Compatible (phase structure supports CI tasks)

  Deferred Items: None
-->

# Physical AI & Humanoid Robotics Textbook Constitution

## Core Principles

### I. Reproducible Environment

All development environments MUST be reproducible across machines and CI systems.

- Node.js LTS (18.x or 20.x) is the required runtime
- Package manager: pnpm (preferred) or npm
- Docusaurus v2 is the documentation framework
- `package.json`, lockfile (`pnpm-lock.yaml` or `package-lock.json`), and `README.md` MUST be committed
- All contributors MUST be able to run `pnpm install && pnpm build` successfully from a clean clone

**Rationale**: Eliminates "works on my machine" issues and ensures CI/CD reliability.

### II. Repository & Branching

All code changes MUST follow a consistent branching and commit strategy.

- Main branch name: `main`
- Feature branches: `feat/<short-description>` (e.g., `feat/chapter-2-sensors`)
- Release branches: `release/<version>` (e.g., `release/1.0.0`)
- Commit message style: Conventional Commits format
  - Format: `type(scope): short-summary`
  - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`
  - Example: `docs(chapter-1): add introduction to humanoid kinematics`

**Rationale**: Enables automated changelog generation and clear project history.

### III. Testing & CI

All pull requests MUST pass automated quality gates before merge.

- Every PR MUST include passing `lint` job in GitHub Actions
- Every PR MUST include passing `build` job in GitHub Actions
- GitHub Actions MUST build Docusaurus and deploy to GitHub Pages on merge to `main`
- Link checking MUST pass for all internal and external references
- No PR may be merged with failing CI checks

**Rationale**: Prevents broken deployments and maintains content quality.

### IV. Security & Safety

All code and content MUST adhere to security best practices.

- No code that can autonomously run remote-destructive commands
- Generated code MUST be sanitized before inclusion
- Secrets (API keys, tokens) MUST NOT be embedded in the repository
- Use environment variables for all sensitive configuration
- `.env` files MUST be in `.gitignore`
- All dependencies MUST be reviewed for known vulnerabilities

**Rationale**: Protects contributors, readers, and infrastructure from security risks.

### V. Content Provenance

All major content chunks MUST include provenance metadata.

- Metadata header format (YAML frontmatter or comment block):
  ```yaml
  author: <name or handle>
  created_by_agent: true | false
  source_prompt: <prompt text or "manual">
  date: YYYY-MM-DD
  ```
- Maintain `history/` folder structure:
  - `history/adr/` - Architecture Decision Records
  - `history/prompts/` - Prompt History Records (PHRs)
  - `history/prompts/constitution/` - Constitution-related PHRs
  - `history/prompts/<feature-name>/` - Feature-specific PHRs
  - `history/prompts/general/` - General PHRs
- Spec versions MUST be tracked with semantic versioning

**Rationale**: Enables traceability, attribution, and AI-assisted content auditing.

### VI. Licensing & Metadata

All content and code MUST have clear licensing.

- Book content license: CC BY-SA 4.0 (Creative Commons Attribution-ShareAlike)
- Code examples license: MIT
- `LICENSE` file at repository root MUST specify dual licensing
- `CONTRIBUTING.md` MUST exist with contribution guidelines
- `CODE_OF_CONDUCT.md` MUST exist with community standards
- All third-party content MUST include attribution

**Rationale**: Ensures legal clarity and encourages open collaboration.

### VII. Deployment

All deployments MUST follow a consistent, documented process.

- Primary deployment target: GitHub Pages
- Deployment method: GitHub Actions official deployment action or `gh-pages` package
- Published URL MUST be documented in `README.md`
- Deployment MUST be automatic on merge to `main`
- Preview deployments SHOULD be available for PRs (optional)
- Deployment status MUST be visible in repository

**Rationale**: Ensures reliable, predictable content delivery.

### VIII. Accessibility & Localization

All content MUST be accessible and prepared for internationalization.

- All pages MUST use i18n-ready string patterns (no hardcoded UI text)
- Docusaurus i18n configuration MUST be enabled
- Urdu translation: placeholder toggle MUST exist (even if translations pending)
- Images MUST include alt text
- Code examples MUST include language identifiers for syntax highlighting
- Content MUST follow semantic HTML structure

**Rationale**: Maximizes reach and inclusivity for global readers.

### IX. Acceptance Criteria

The project MUST meet these minimum acceptance criteria at all times.

- Docusaurus site MUST build locally with `pnpm build` without errors
- Docusaurus site MUST serve locally with `pnpm start` without errors
- At least one chapter (Chapter 1) MUST exist as MDX
- All internal links MUST pass automated link checking
- README MUST include setup instructions and published URL
- CI pipeline MUST be green on `main` branch

**Rationale**: Defines the minimum viable state for the project.

## Technology Stack

**Framework**: Docusaurus v2
**Runtime**: Node.js LTS (18.x or 20.x)
**Package Manager**: pnpm (preferred) or npm
**Hosting**: GitHub Pages
**CI/CD**: GitHub Actions
**Content Format**: MDX (Markdown + JSX)
**Version Control**: Git with GitHub

## Development Workflow

### Branch Workflow

1. Create feature branch from `main`: `feat/<description>`
2. Implement changes with atomic commits (Conventional Commits)
3. Open PR against `main`
4. Ensure all CI checks pass (lint, build)
5. Request review if applicable
6. Merge via squash or merge commit
7. Automatic deployment triggers on merge

### Quality Gates

| Gate | Tool | Trigger |
|------|------|---------|
| Lint | ESLint / Markdownlint | PR, Push |
| Build | Docusaurus build | PR, Push |
| Link Check | markdown-link-check | PR, Push |
| Deploy | GitHub Actions | Merge to main |

### Content Review Process

- All AI-generated content MUST be reviewed by a human before merge
- Content provenance metadata MUST be verified
- Technical accuracy MUST be validated for robotics content

## Governance

### Amendment Procedure

1. Propose amendment via PR modifying this constitution
2. Include rationale and impact assessment
3. Amendments require explicit approval
4. Version number MUST be updated per semantic versioning:
   - MAJOR: Backward-incompatible principle changes or removals
   - MINOR: New principles or sections added
   - PATCH: Clarifications, typo fixes, non-semantic changes
5. `LAST_AMENDED_DATE` MUST be updated to amendment date

### Compliance

- All PRs and reviews MUST verify compliance with this constitution
- Non-compliance MUST be documented and justified in PR description
- Constitution supersedes conflicting practices
- Use `CLAUDE.md` for runtime development guidance

### Versioning Policy

- Constitution follows semantic versioning (MAJOR.MINOR.PATCH)
- Breaking changes require migration documentation
- All versions MUST be tracked in `history/`

**Version**: 1.0.0 | **Ratified**: 2025-12-09 | **Last Amended**: 2025-12-09
