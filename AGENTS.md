# AGENTS.md - Multi-Agent SDD Protocol

This repository is governed by the Spec-Driven Development (SDD) framework.

## Agent Guidelines:
1. **Lifecycle Adherence:** All features reside in `.sdd/features/<feature-id>/` across stages 01 through 08.
2. **Quality Gates:** Every stage transition must satisfy its quality gate requirements before advancing.
3. **Continuous State Tracking:**
   - Active state is stored in `.sdd/state.json`.
   - Task items are tracked in `.sdd/features/<id>/04-tasks.json`.
4. **Session Resumption:**
   - Run `npx sdd resume` to receive the high-density context snapshot (< 1500 tokens).
