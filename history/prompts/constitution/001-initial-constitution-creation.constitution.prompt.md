---
id: 001
title: Initial Constitution Creation
stage: constitution
date: 2025-12-09
surface: agent
model: claude-opus-4-5-20251101
feature: none
branch: master
user: azka
command: /sp.constitution
labels: ["constitution", "governance", "docusaurus", "robotics-textbook"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

/sp.constitution
System: Set global rules for the "Physical AI & Humanoid Robotics Textbook" project. These rules will be enforced by all subagents and in all specifications, plans, tasks and implementations.

Rules:
1. Reproducible environment:
   - Node.js LTS (18.x or 20.x) and pnpm or npm.
   - Docusaurus v2; commit package.json, lockfile, and README.
2. Repo & branches:
   - Main branch name: main.
   - Feature branches: feat/<short-description>.
   - Release branches: release/<version>.
   - Commit message style: Conventional Commits (type(scope): short-summary).
3. Testing & CI:
   - Every PR must include a passing `lint` and `build` job in GitHub Actions.
   - Use a GitHub Action that builds Docusaurus and deploys to GitHub Pages on merge to main.
4. Security & safety:
   - No code that can autonomously run remote-destructive commands.
   - Sanitize generated code; do not embed secrets in repo. Use environment variables for API keys.
5. Content provenance:
   - Every major content chunk must have a small metadata header (author, created_by_agent: true/false, source_prompt, date).
   - Maintain a `history/` folder with ADRs, prompt history, and spec versions.
6. Licensing & metadata:
   - Default license: CC BY-SA 4.0 for book content; MIT for code.
   - Include `CONTRIBUTING.md` and `CODE_OF_CONDUCT.md`.
7. Deployment:
   - Use GH Pages via `gh-pages` or GitHub Actions official deployment action. Ensure published URL is documented in README.
8. Accessibility & localization:
   - All pages must include i18n-ready strings and a plan for Urdu translation (placeholder toggle).
9. Acceptance criteria:
   - Docusaurus site builds locally with `pnpm build` and serves with `pnpm start`.
   - A single chapter (Chapter 1) exists as MDX and passes link checks.

End system. Please confirm the constitution is saved as `specs/constitution.md` and produce a single-line summary suitable for PR title.

## Response snapshot

Created project constitution v1.0.0 at `.specify/memory/constitution.md` with 9 core principles:
1. Reproducible Environment (Node.js LTS, Docusaurus v2, pnpm)
2. Repository & Branching (main branch, feat/release branches, Conventional Commits)
3. Testing & CI (GitHub Actions lint/build, auto-deploy)
4. Security & Safety (no destructive code, env vars for secrets)
5. Content Provenance (metadata headers, history/ folder)
6. Licensing & Metadata (CC BY-SA 4.0 content, MIT code)
7. Deployment (GitHub Pages, documented URL)
8. Accessibility & Localization (i18n-ready, Urdu placeholder)
9. Acceptance Criteria (build/start works, Chapter 1 exists)

Includes Technology Stack, Development Workflow, and Governance sections.

## Outcome

- ✅ Impact: High - establishes foundational governance for entire project
- 🧪 Tests: N/A - constitution is documentation
- 📁 Files: .specify/memory/constitution.md (created), history/prompts/constitution/ (created)
- 🔁 Next prompts: Initialize Docusaurus project, create Chapter 1 MDX, setup GitHub Actions
- 🧠 Reflection: Constitution successfully captures all 9 user-specified rules with clear MUST/SHOULD language

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Manual review - PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Validate constitution against actual Docusaurus setup
