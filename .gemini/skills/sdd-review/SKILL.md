---
name: sdd-review
description: Review stage. Audit code against spec requirements, types, and invariants.
---

# SDD Spec Conformance Review (Stage 06)

Use this skill to audit completed code before final verification.

## Checklist
1. **Spec Alignment**: Compare implemented code 1-1 against `03-implementation-spec.md`.
2. **Invariants**: Verify no system invariants in `.sdd/memory/invariants.md` were broken.
3. **Type Safety & Style**: Ensure no unwanted `any` casts or unhandled errors.
4. Record findings and approval in `.sdd/features/<feature-id>/05-reviews.md`.
5. Advance to verification (`npx sdd stage next`).
