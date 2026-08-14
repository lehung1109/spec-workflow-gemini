---
name: sdd-handoff
description: Handoff stage. Summarize progress, record ADRs, and create context snapshot.
---

# SDD Handoff & Memory Sync (Stage 08)

Use this skill when wrapping up a feature or session.

## Steps
1. Summarize completed achievements, key changes, and remaining actions in `.sdd/features/<feature-id>/07-handoff.md`.
2. Sync all new architecture decisions into `.sdd/memory/decisions.md`.
3. Update system invariants in `.sdd/memory/invariants.md`.
4. Generate context snapshot: `npx sdd resume > .sdd/memory/context-snapshot.md`.
5. Update state.
