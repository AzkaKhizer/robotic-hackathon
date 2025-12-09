---
id: 002
title: Implementation Plan Creation
stage: plan
date: 2025-12-09
surface: agent
model: claude-opus-4-5-20251101
feature: 001-robotics-textbook-spec
branch: 001-robotics-textbook-spec
user: azka
command: /sp.plan
labels: ["plan", "milestones", "docusaurus", "ci-cd", "rag"]
links:
  spec: specs/001-robotics-textbook-spec/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-robotics-textbook-spec/plan.md
  - specs/001-robotics-textbook-spec/research.md
  - specs/001-robotics-textbook-spec/data-model.md
  - specs/001-robotics-textbook-spec/quickstart.md
  - specs/001-robotics-textbook-spec/contracts/rag-schema.json
  - plans/implementation-plan.json
tests:
  - none
---

## Prompt

Goal: Generate an implementation plan (milestones with tasks & deliverables) for producing the Docusaurus textbook according to `specs/book-spec.md`. The plan should focus ONLY on phase 1: scaffold, content-seed (first 3 chapters), CI & GitHub Pages deployment.

Produce:
1) Milestones (ordered):
   - M1: Repo scaffold & tooling (Spec-Kit-Plus template + Docusaurus)
   - M2: CI, build, and GH Pages deployment
   - M3: Seed content: Chapter 0 (Intro), Chapter 1 (ROS2 fundamentals), Chapter 2 (Simulation intro)
   - M4: Content metadata and indexer prep (history/, manifest)
2) For each milestone list:
   - Timebox (hours), responsible agent (Claude Code or human), success criteria.
   - Dependencies.
3) Deliverables per milestone: exact file names, sample commands (shell) to reproduce: e.g. `npx create-docusaurus@latest my-book classic`, `pnpm install`, `pnpm build`, `git commit -m "feat: scaffold docusaurus"`.
4) Risk list (top 5 risks) and mitigations (e.g., GPU requirements, large USD assets — provide placeholders).
5) Minimum viable demo for judging (what to show in 90s): published GH Pages link with the first 3 chapters and an embedded "ask chapter" widget (placeholder) showing question → search in `history/`.

Output format: JSON plan with `milestones[]` containing `id, title, tasks[], estimate_hours, acceptance_criteria`. Save as `plans/implementation-plan.json`.

## Response snapshot

Created comprehensive Phase 1 implementation plan with:

**4 Milestones** (8 hours total):
- M1: Repository Scaffold & Tooling (2h) - Docusaurus + TypeScript + pnpm
- M2: CI, Build, GitHub Pages (1.5h) - GitHub Actions workflow
- M3: Seed Content (3h) - 3 chapters with frontmatter + AskChapterWidget
- M4: Indexer Prep (1.5h) - RAG extraction script + schema

**Key Deliverables**:
- `plans/implementation-plan.json` - JSON plan with milestones, tasks, commands
- `specs/001-robotics-textbook-spec/plan.md` - Markdown implementation plan
- `specs/001-robotics-textbook-spec/research.md` - Technology decisions
- `specs/001-robotics-textbook-spec/data-model.md` - Entity model
- `specs/001-robotics-textbook-spec/quickstart.md` - Developer guide
- `specs/001-robotics-textbook-spec/contracts/rag-schema.json` - RAG JSON Schema

**5 Risks Identified**:
1. Docusaurus v3 breaking changes
2. Large USD assets exceeding GitHub limits
3. GitHub Pages deployment failures
4. MDX syntax errors breaking build
5. i18n RTL (Urdu) rendering issues

**90-Second Demo Flow**:
1. Show GitHub repo with CI badge
2. Open live GitHub Pages URL
3. Navigate 3 chapters
4. Show frontmatter provenance
5. Demo AskChapterWidget placeholder
6. Show RAG extraction JSON

## Outcome

- ✅ Impact: High - provides complete Phase 1 roadmap with actionable tasks
- 🧪 Tests: N/A - planning phase
- 📁 Files: 6 files created (plan.md, research.md, data-model.md, quickstart.md, rag-schema.json, implementation-plan.json)
- 🔁 Next prompts: /sp.tasks to generate detailed task breakdown, then implement M1-M4
- 🧠 Reflection: Plan is realistic with 8-hour estimate; all constitution checks pass

## Evaluation notes (flywheel)

- Failure modes observed: None - constitution gates all passed
- Graders run and results (PASS/FAIL): Constitution Check - ALL PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Validate milestones against actual implementation time
