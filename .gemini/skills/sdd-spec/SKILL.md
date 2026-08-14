---
name: sdd-spec
description: Implementation Spec stage. Define step-by-step algorithms, edge cases, and system invariants.
---

# SDD Implementation Spec (Stage 03)

Use this skill to convert LLD contracts into an actionable, unambiguous implementation specification.

## Instructions
1. Detail step-by-step execution logic for every component.
2. List boundary conditions and edge cases with expected handling.
3. Define system invariants in `.sdd/memory/invariants.md`.
4. Check for and eliminate all red flags (no "TBD", "TODO", "implement later").
5. Populate `.sdd/features/<feature-id>/03-implementation-spec.md`.
6. Advance stage (`sdd stage next`).
