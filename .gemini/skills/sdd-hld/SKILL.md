---
name: sdd-hld
description: High-Level Design stage. Explore architecture, system context, trade-offs, and record ADRs.
---

# SDD High-Level Design (Stage 01)

Use this skill when starting any new feature or architectural subsystem.

## Hard Gate: Do Not Write Code
Do NOT write implementation code or low-level interfaces until HLD is approved by the user.

## Workflow
1. Understand requirements, user intent, and scope boundaries.
2. Formulate 2-3 architectural approaches with trade-off analysis.
3. Record architectural decisions in `.sdd/memory/decisions.md`.
4. Populate `.sdd/features/<feature-id>/01-hld.md`.
5. Request user review and explicit approval before advancing to LLD (`sdd stage next`).
