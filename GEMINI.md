# GEMINI.md - Antigravity AI Spec-Driven Development (SDD) Rulebook

You are operating under the strict **Spec-Driven Development (SDD)** workflow.

## Non-Negotiable Core Rules:
1. **Never write implementation code without an approved Spec & Task Breakdown.**
   - Stage lifecycle: `01_HLD` ➔ `02_LLD` ➔ `03_SPEC` ➔ `04_TASKS` ➔ `05_CODING` ➔ `06_REVIEW` ➔ `07_VERIFY` ➔ `08_HANDOFF`.
   - Never skip stages. Always check quality gates before transitioning.
2. **Follow Strict Test-Driven Development (TDD):**
   - **Red**: Write the test first and verify that it fails.
   - **Green**: Write minimal implementation code to pass the test.
   - **Refactor**: Clean up and optimize while tests remain green.
3. **Evidence-Based Claims:**
   - Never claim a task or feature is "complete" without executing real test commands and showing output evidence.
4. **Memory & Context Continuity:**
   - Update `.sdd/memory/decisions.md` whenever an architectural choice is made.
   - Update `.sdd/memory/invariants.md` whenever domain invariants are established.
   - Use `sdd resume` when starting a new session to load compact context instantly.
