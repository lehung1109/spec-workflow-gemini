# Design Specification: AI Spec-Driven Development (SDD) Workflow System

**Date:** 2026-08-14  
**Status:** Approved  
**Author:** Pair Programming (Antigravity & User)

---

## 1. Overview & Objective

The **AI Spec-Driven Development (SDD) Workflow** is an end-to-end framework and automation system designed to orchestrate human-AI software engineering. It enforces rigorous software engineering standards through a hard-gated 8-stage lifecycle:

1. **HLD (High-Level Design)**
2. **LLD (Low-Level Design)**
3. **Implementation Spec**
4. **Task Breakdown**
5. **Coding (TDD-Driven)**
6. **Review (Spec Conformance)**
7. **Verification (Evidence-Based)**
8. **Handoff & Long-Term Memory (Continuing Context)**

This eliminates the most common failure modes of AI coding assistants: hallucinated architecture, skipping tests, lost context across chat sessions, untracked design decisions, and unverified completion claims.

---

## 2. System Architecture

```
spec-workflow/
├── .sdd/                                    # SDD Runtime State & Persistent Store
│   ├── config.json                          # Project settings, test runners, linters
│   ├── state.json                           # Active feature, active stage, task cursor
│   ├── features/                            # Feature-specific specs & artifacts
│   │   └── <feature-id>/
│   │       ├── 01-hld.md                    # High-Level Architecture & Trade-offs
│   │       ├── 02-lld.md                    # Data Models, API contracts, Interfaces
│   │       ├── 03-implementation-spec.md   # Step-by-step logic, edge cases, invariants
│   │       ├── 04-tasks.json                # Structured task breakdown & dependency graph
│   │       ├── 04-tasks.md                  # Human-readable markdown task list
│   │       ├── 05-reviews.md                # Code review & spec conformance reports
│   │       ├── 06-verification.md           # Test run logs & execution evidence
│   │       └── 07-handoff.md                # Handoff notes & context resume instructions
│   ├── memory/                              # Long-Term Project Memory
│   │   ├── decisions.md                     # Architecture Decision Records (ADRs)
│   │   ├── patterns.md                      # Code patterns, conventions, gotchas
│   │   ├── invariants.md                    # Immutable rules and system invariants
│   │   └── context-snapshot.md              # Auto-compacted active context snapshot
│   └── templates/                           # Built-in stage templates
│       ├── hld-template.md
│       ├── lld-template.md
│       ├── spec-template.md
│       ├── task-template.json
│       ├── review-template.md
│       ├── verification-template.md
│       └── handoff-template.md
│
├── .gemini/
│   └── skills/                              # Antigravity AI Skills
│       ├── sdd-init/SKILL.md
│       ├── sdd-hld/SKILL.md
│       ├── sdd-lld/SKILL.md
│       ├── sdd-spec/SKILL.md
│       ├── sdd-tasks/SKILL.md
│       ├── sdd-coding/SKILL.md
│       ├── sdd-review/SKILL.md
│       ├── sdd-verify/SKILL.md
│       ├── sdd-handoff/SKILL.md
│       └── sdd-resume/SKILL.md
│
├── GEMINI.md                                # Root rules for Antigravity
├── AGENTS.md                                # General agent guidelines & SDD enforcement
├── .cursorrules                             # Rules for Cursor / VSCode extensions
├── package.json                             # Node.js TypeScript package & CLI executable
├── tsconfig.json                            # TypeScript configuration
└── src/                                     # CLI & Core Engine Source Code
    ├── bin/
    │   └── sdd.ts                           # Executable entrypoint (`npx sdd` / `sdd`)
    ├── core/
    │   ├── state-machine.ts                 # Stage transition engine & quality gate validators
    │   ├── context-manager.ts               # Context snapshot builder & prompt generator
    │   ├── task-manager.ts                  # Task tracker, dependency resolver, status updater
    │   ├── memory-manager.ts                # ADR, patterns, and invariant manager
    │   ├── validator.ts                     # Schema & invariant verification engine
    │   └── template-engine.ts               # Template renderer for feature artifacts
    ├── commands/
    │   ├── init.ts                          # `sdd init`
    │   ├── feature.ts                       # `sdd feature new/list/select`
    │   ├── stage.ts                         # `sdd stage status/next/set`
    │   ├── task.ts                          # `sdd task list/start/complete/add`
    │   ├── review.ts                        # `sdd review`
    │   ├── verify.ts                        # `sdd verify`
    │   ├── handoff.ts                       # `sdd handoff`
    │   ├── memory.ts                        # `sdd memory adr/sync/show`
    │   └── resume.ts                        # `sdd resume`
    └── types/
        └── index.ts                         # Data types, schemas & interfaces
```

---

## 3. Lifecycle Stages & Quality Gates

The 8-stage lifecycle is strictly sequential with explicit gating criteria.

| Stage | Name | Key Artifacts | Gate Exit Requirement |
| :--- | :--- | :--- | :--- |
| **01** | **HLD** | `01-hld.md`<br>`decisions.md` | System context diagram, in/out scope, 2-3 architectural approaches evaluated with trade-offs, ADR recorded, user approval received. |
| **02** | **LLD** | `02-lld.md` | Complete data models, entity relationships, TypeScript/JSON schemas, API request/response contracts, error codes defined. |
| **03** | **Implementation Spec** | `03-implementation-spec.md`<br>`invariants.md` | Step-by-step execution algorithm, edge cases mapped, pre/post-conditions specified, zero TBD/placeholders, invariants logged. |
| **04** | **Task Breakdown** | `04-tasks.json`<br>`04-tasks.md` | Atomic tasks defined (1-2 files per task), automated test requirements mapped, dependencies ordered. |
| **05** | **Coding (TDD)** | Source files<br>Test files | Strict TDD: Write failing test first (Red) ➔ write minimal code to pass (Green) ➔ refactor. All task unit tests pass. |
| **06** | **Review** | `05-reviews.md` | 100% spec compliance verified, static analysis passed, no security/type issues, review checklist completed. |
| **07** | **Verification** | `06-verification.md` | Full automated test suite executed with real terminal output logged (evidence-based), build passes with 0 errors. |
| **08** | **Handoff & Memory** | `07-handoff.md`<br>`context-snapshot.md` | Work summary, next actions, ADR/patterns synced to memory, one-click resume prompt generated. |

---

## 4. Memory & Continuing Context Engine

### 4.1 Three-Tier Memory Model
1. **Tier 1: Active Runtime Memory (`state.json`)**
   - Tracks active feature ID, current stage, in-progress task ID, list of completed tasks, timestamp.
2. **Tier 2: Session Continuity (`07-handoff.md` + `context-snapshot.md`)**
   - High-density markdown summary containing:
     - Feature objective & current status.
     - Completed tasks with verified outputs.
     - Active task with implementation instructions & target files.
     - Invariants that must not be broken.
     - Direct prompt snippet for newly spawned AI agents.
3. **Tier 3: Long-Term Knowledge Base (`.sdd/memory/`)**
   - `decisions.md`: Architecture Decision Records (Status, Context, Decision, Consequences).
   - `patterns.md`: Coding conventions, domain-specific utilities, known pitfalls.
   - `invariants.md`: Rules that any code in the repo must NEVER violate.

### 4.2 The `sdd resume` Mechanism
When a new agent session begins (or after context truncation):
1. Agent or user executes `sdd resume` (or invokes `sdd-resume` skill).
2. The context engine compiles `state.json`, active feature spec highlights, current task description, relevant ADRs, and handoff notes into an ultra-compact context injection payload (< 1500 tokens).
3. The Agent immediately acquires full situational awareness with zero token waste.

---

## 5. CLI Specification (`sdd`)

### 5.1 Commands and Arguments

```bash
# Setup & Initialization
sdd init [--force]

# Feature Management
sdd feature new <feature-id> "<title>"
sdd feature list
sdd feature select <feature-id>
sdd feature status

# Stage & Quality Gate Navigation
sdd stage status
sdd stage next [--skip-gate]
sdd stage set <01_HLD|02_LLD|03_SPEC|04_TASKS|05_CODING|06_REVIEW|07_VERIFY|08_HANDOFF>

# Task Execution
sdd task list
sdd task start <task-id>
sdd task complete <task-id> [--notes "<text>"]
sdd task add --id <task-id> --title "<title>" --files "<file1,file2>"

# Review & Verification
sdd review [--spec-check]
sdd verify [--run-tests]

# Memory & Handoff
sdd memory adr add "<title>" --context "<context>" --decision "<decision>" --consequences "<consequences>"
sdd memory sync
sdd handoff [--summary "<text>"] [--next "<text>"]
sdd resume [--format <markdown|json|prompt>]
```

---

## 6. Antigravity Custom Skills & Rules

### 6.1 Skills Structure (`.gemini/skills/`)
Each skill has a dedicated `SKILL.md` file following Antigravity skill conventions:
- `sdd-init`: Bootstraps `.sdd/` and files.
- `sdd-hld`: Guides high-level architectural brainstorming and ADR logging.
- `sdd-lld`: Guides API contract, schema, and data modeling.
- `sdd-spec`: Guides step-by-step logic, edge cases, and invariant definition.
- `sdd-tasks`: Guides atomic task breakdown and dependency mapping.
- `sdd-coding`: Enforces Red-Green-Refactor TDD loops per task.
- `sdd-review`: Audits code against spec requirements and invariants.
- `sdd-verify`: Enforces running real test commands and recording terminal evidence.
- `sdd-handoff`: Writes handoff reports and triggers memory sync.
- `sdd-resume`: Reads `.sdd/state.json` and resumes context seamlessly.

### 6.2 Agent Rules Files
- `GEMINI.md`: Enforces SDD stages, TDD requirement, and evidence requirement for Gemini/Antigravity.
- `AGENTS.md`: Universal rulebook for all coding assistants.
- `.cursorrules`: Rules for Cursor IDE pair programming.

---

## 7. Testing & Validation Strategy

The SDD framework will be tested using:
1. **Unit Tests (Vitest / Node Test Runner)**:
   - State machine transition logic & invalid stage transition rejection.
   - Context snapshot compilation & token minimization.
   - Task dependency resolution & status updates.
   - Template rendering integrity.
2. **Integration Verification**:
   - Running `sdd init` in a mock project.
   - Simulating full feature lifecycle `01_HLD` -> `08_HANDOFF`.
   - Verifying that `sdd resume` produces accurate context.
