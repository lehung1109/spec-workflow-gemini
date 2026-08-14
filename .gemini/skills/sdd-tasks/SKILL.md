---
name: sdd-tasks
description: Task Breakdown stage. Divide spec into bite-sized atomic tasks with TDD criteria.
---

# SDD Task Breakdown (Stage 04)

Use this skill to break down an approved implementation spec into atomic, independently testable tasks.

## Instructions
1. Decompose the spec into atomic tasks (1-2 files per task).
2. Each task must specify:
   - `id`: Unique identifier (e.g., `TASK-01`)
   - `title` and `description`
   - `targetFiles` and `testFiles`
   - `dependencies`
3. Save to `.sdd/features/<feature-id>/04-tasks.json` and human-readable `04-tasks.md`.
4. Advance stage to coding (`sdd stage next`).
