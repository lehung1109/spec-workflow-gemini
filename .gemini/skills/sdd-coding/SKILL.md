---
name: sdd-coding
description: Coding stage with strict Test-Driven Development (TDD: Red -> Green -> Refactor).
---

# SDD Coding with TDD (Stage 05)

Use this skill when implementing tasks.

## Strict TDD Workflow per Task
1. Check next executable task (`npx sdd task next` or `npx sdd task start <id>`).
2. **Red**: Write a failing automated test that accurately asserts the expected behavior.
3. **Verify Red**: Run test command to confirm it fails as expected.
4. **Green**: Write minimal implementation code to satisfy the test.
5. **Verify Green**: Run test command to confirm it passes.
6. **Refactor**: Clean up and optimize code while keeping tests green.
7. Mark task complete (`npx sdd task complete <id> --notes "<notes>"`).
8. Commit task changes.
9. When all tasks in feature are complete, advance to review (`npx sdd stage next`).
