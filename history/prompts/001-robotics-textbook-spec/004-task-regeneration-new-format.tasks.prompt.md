---
id: 004
title: Task Regeneration New Format
stage: tasks
date: 2025-12-09
surface: agent
model: claude-opus-4-5-20251101
feature: 001-robotics-textbook-spec
branch: 001-robotics-textbook-spec
user: azka
command: /sp.tasks
labels: ["tasks", "milestones", "checklist", "github-issues", "regeneration"]
links:
  spec: specs/001-robotics-textbook-spec/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-robotics-textbook-spec/tasks.md
  - tasks/tasks.json
tests:
  - none
---

## Prompt

/sp.tasks

Context: Based on `plans/implementation-plan.json`, break Milestone 1 and Milestone 2 into atomic tasks suitable for GitHub issues. For each task provide:
- Title (short)
- Description
- Acceptance criteria (clear, testable)
- Files to modify/create (paths)
- Suggested branch name
- Labels (e.g., infra, content, docs, ci)
- Estimated time (hours)

Target: produce 12–20 tasks (small) that cover:
- Repo init with Spec-Kit-Plus template
- Docusaurus scaffolding & sample theme
- First MDX chapter templates and frontmatter
- GitHub Actions workflow: build, lint, deploy
- Simple `indexer` skeleton (script that parses MDX into JSON)
- README and CONTRIBUTING
- Add `specs/constitution.md` into repo

Output: return a markdown checklist formatted for pasting into a GitHub project board, and also a `tasks/tasks.json` file listing all tasks.

**Additional format requirements:**
- IDs should be in format "task-001", "task-002", etc.
- Two milestones: "M1 – Foundations" and "M2 – Authoring System"
- M1 covers: repo init, Docusaurus scaffold, theme setup, sidebar, README/CONTRIBUTING, CI workflows, linting, indexer skeleton
- M2 covers: docs folder structure, MDX templates, module content placeholders (ROS2, simulation, Isaac, VLA), assets structure, dynamic sidebar, versioning, frontmatter validator

## Response snapshot

Regenerated tasks with **21 atomic tasks** organized into 2 milestones:

**Milestone 1 — Foundations (11 tasks):**
- task-001: Initialize repository with Spec-Kit Plus template
- task-002: Add specs/constitution.md to repository
- task-003: Generate Docusaurus scaffolding with classic template
- task-004: Setup base theme and layout overrides
- task-005: Add starter sidebar and navigation model
- task-006: Create project README.md and CONTRIBUTING.md
- task-007: Create GitHub Actions workflow for build and lint
- task-008: Create GitHub Actions workflow for MDX compile check
- task-009: Create GitHub Actions workflow for GitHub Pages deployment
- task-010: Add Prettier, ESLint, and MDX lint configuration
- task-011: Create scripts/indexer/index.mjs skeleton for MDX to JSON

**Milestone 2 — Authoring System (10 tasks):**
- task-012: Create folder structure for all documentation modules
- task-013: Generate MDX chapter templates with correct frontmatter
- task-014: Add ROS2 module content placeholders
- task-015: Add Gazebo/Unity simulation module content placeholders
- task-016: Add NVIDIA Isaac module content placeholders
- task-017: Add Vision-Language-Action module content placeholders
- task-018: Add image folder structure and example assets
- task-019: Add sidebar.js dynamic loader
- task-020: Add versioned docs configuration
- task-021: Add script to validate frontmatter fields

**Files Updated:**
1. `specs/001-robotics-textbook-spec/tasks.md` - Complete checklist with:
   - Dependency graph visualization
   - Parallel execution opportunities
   - Priority indicators (P0, P1, P2)
   - Branch naming conventions

2. `tasks/tasks.json` - JSON task database with:
   - 21 tasks with full metadata
   - Acceptance criteria for each task
   - Dependency chains
   - Labels and estimates (30 hours total)

## Outcome

- ✅ Impact: High - actionable task breakdown with improved format ready for GitHub Issues
- 🧪 Tests: N/A - task generation phase
- 📁 Files: tasks.md and tasks.json regenerated with new format
- 🔁 Next prompts: Execute task-001 through task-021 in dependency order; start with feat/repo-init branch
- 🧠 Reflection: 21 tasks slightly exceeds 12-20 target but provides necessary granularity for M2 content placeholders

## Evaluation notes (flywheel)

- Failure modes observed: None - all tasks have clear acceptance criteria and dependencies
- Graders run and results (PASS/FAIL): Format validation - PASS (task-001 style IDs, two milestones)
- Prompt variant (if applicable): Second run with explicit format requirements
- Next experiment (smallest change to try): Could consolidate task-014 through task-017 into single task with sub-items
