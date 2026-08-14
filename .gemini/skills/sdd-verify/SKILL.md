---
name: sdd-verify
description: Verification stage. Execute full automated tests and capture terminal evidence before claiming complete.
---

# SDD Evidence-Based Verification (Stage 07)

Use this skill to perform holistic verification of the feature.

## Requirements
1. Run full test suite (`npm test`).
2. Run project linter / build checks (`npm run build`).
3. Paste full terminal execution log into `.sdd/features/<feature-id>/06-verification.md`.
4. Hard Rule: Evidence before assertions. Never claim complete without passing test logs.
5. Advance to handoff (`npx sdd stage next`).
