---
name: sdd-init
description: Initialize SDD (Spec-Driven Development) workspace, directory structure, config, and templates.
---

# SDD Init Skill

Use this skill when setting up a new repository or feature for Spec-Driven Development.

## Instructions
1. Run `npx sdd init` or create the `.sdd/` root directory.
2. Ensure the following structure is present:
   - `.sdd/config.json`
   - `.sdd/state.json`
   - `.sdd/features/`
   - `.sdd/memory/decisions.md`
   - `.sdd/memory/invariants.md`
   - `.sdd/memory/patterns.md`
3. Verify that git repository is initialized.
