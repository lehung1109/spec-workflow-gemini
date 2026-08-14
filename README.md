# AI Spec-Driven Development (SDD) Workflow Framework

> **A hard-gated, specification-first AI development framework and CLI orchestrator designed to eliminate AI context drift, prevent hallucinated architectures, enforce strict TDD, and provide seamless context continuity across machines, sessions, and timezones.**

---

## 📑 Table of Contents
- [1. Overview & Core Philosophy](#1-overview--core-philosophy)
- [2. The 8-Stage SDD Lifecycle](#2-the-8-stage-sdd-lifecycle)
- [3. Project Structure](#3-project-structure)
- [4. Quick Start Guide](#4-quick-start-guide)
- [5. Cross-Device & Remote Team Collaboration](#5-cross-device--remote-team-collaboration)
- [6. CLI Commands Reference (`sdd`)](#6-cli-commands-reference-sdd)
- [7. Antigravity Custom Skills Suite](#7-antigravity-custom-skills-suite)
- [8. Agent Rulebooks & IDE Integration](#8-agent-rulebooks--ide-integration)
- [9. Testing & Build](#9-testing--build)

---

## 1. Overview & Core Philosophy

Most AI coding assistants struggle on non-trivial projects due to:
1. **Context Loss & Truncation:** Forgetting architectural decisions after 1-2 chat sessions.
2. **Skipping Quality Gates:** Jumper straight into writing broken implementation code without architecture or interface specs.
3. **Fictitious Completion Claims:** Saying "all done" without running automated tests or providing real terminal evidence.

The **Spec-Driven Development (SDD)** framework solves this by enforcing a **hard-gated 8-stage lifecycle**, **strict Test-Driven Development (TDD)**, and a **3-tier persistent memory engine**.

---

## 2. The 8-Stage SDD Lifecycle

```mermaid
stateDiagram-v2
    [*] --> 01_HLD: Initialize Feature (sdd feature new)
    01_HLD --> 02_LLD: Architecture & Trade-offs Approved
    02_LLD --> 03_SPEC: Data Models & Interfaces Approved
    03_SPEC --> 04_TASKS: Detailed Logic & Invariants Approved
    04_TASKS --> 05_CODING: Atomic Tasks & Dependencies Resolved
    05_CODING --> 06_REVIEW: All Task Tests Pass (TDD Green)
    06_REVIEW --> 07_VERIFY: 100% Spec Conformance Verified
    07_VERIFY --> 08_HANDOFF: Test Suite Passes + Evidence Captured
    08_HANDOFF --> [*]: Memory Synced (ADRs, Patterns, Snapshot)
```

| Stage | Name | Key Deliverables | Quality Gate Criteria |
| :--- | :--- | :--- | :--- |
| **01** | **HLD** | `01-hld.md`<br>`decisions.md` | System context, in/out scope, 2-3 technical approaches with trade-off analysis, user sign-off. |
| **02** | **LLD** | `02-lld.md` | Complete TypeScript/data schemas, API endpoint contracts, error codes, zero `any`/TBD types. |
| **03** | **SPEC** | `03-implementation-spec.md`<br>`invariants.md` | Step-by-step algorithms, edge case handling, explicit domain invariants. |
| **04** | **TASKS** | `04-tasks.json`<br>`04-tasks.md` | Bite-sized atomic tasks (1-2 files each) with automated test criteria & dependency graph. |
| **05** | **CODING** | Source & Test files | Strict TDD: **Red** (failing test) ➔ **Green** (minimal code to pass) ➔ **Refactor**. |
| **06** | **REVIEW** | `05-reviews.md` | Line-by-line audit against `03-implementation-spec.md` & invariant compliance check. |
| **07** | **VERIFY** | `06-verification.md` | Full automated test suite execution with terminal evidence logged. |
| **08** | **HANDOFF** | `07-handoff.md`<br>`context-snapshot.md` | Progress delta, next immediate action, ADR sync, one-click resume prompt generated. |

---

## 3. Project Structure

```
.
├── .sdd/                                    # SDD Runtime State & Persistent Memory
│   ├── config.json                          # Project settings, test runners, linters
│   ├── state.json                           # Active feature, stage, task cursor
│   ├── features/                            # Feature specs and deliverables
│   │   └── <feature-id>/
│   │       ├── 01-hld.md                    # High-Level Architecture
│   │       ├── 02-lld.md                    # Data Models & Interfaces
│   │       ├── 03-implementation-spec.md   # Step-by-step logic & invariants
│   │       ├── 04-tasks.json                # Task list & dependency graph
│   │       ├── 05-reviews.md                # Conformance review report
│   │       ├── 06-verification.md           # Terminal verification logs
│   │       └── 07-handoff.md                # Session handoff notes
│   └── memory/                              # Persistent Knowledge Base
│       ├── decisions.md                     # Architecture Decision Records (ADRs)
│       ├── invariants.md                    # Immutable rules system must never violate
│       ├── patterns.md                      # Code patterns & conventions
│       └── context-snapshot.md              # Auto-compacted active context snapshot
│
├── .gemini/
│   └── skills/                              # Antigravity Custom Skills Suite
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
├── AGENTS.md                                # Universal multi-agent protocol
├── .cursorrules                             # Rules for Cursor IDE
├── package.json                             # Package manifest & CLI binary
├── tsconfig.json                            # TypeScript configuration
└── src/                                     # Core SDD Engine & CLI implementation
```

---

## 4. Quick Start Guide

### Option A: Use within this Repository
```bash
# 1. Install dependencies
npm install

# 2. Build the TypeScript CLI
npm run build

# 3. Initialize SDD in any project
npm run sdd -- init -n "My Awesome Project"
```

### Option B: Link CLI Globally (Use in ANY Project on your Machine)
```bash
# In this repo directory:
npm link

# Now in ANY directory (Python, Go, Rust, React, etc.):
cd /path/to/any-project
sdd init -n "My App"
sdd feature new auth-flow "User Authentication"
```

### Option C: Install Global Antigravity Skills
Copy `.gemini/skills/` into your user global Antigravity customizations folder:
- **Windows:** `C:\Users\<User>\.gemini\antigravity-cli\custom\skills\`
- **macOS/Linux:** `~/.gemini/antigravity-cli/custom/skills/`

All your Antigravity sessions across all projects will automatically have access to all `sdd-*` skills!

---

## 5. Cross-Device & Remote Team Collaboration

The SDD framework uses **Git as the Single Source of Truth** for state, memory, and continuing context.

```
 [ Machine A: Office PC (5 PM) ]
   1. Complete TASK-02 with TDD
   2. Run `sdd handoff` (auto-generates 07-handoff.md & updates state.json)
   3. `git commit -am "feat: complete task 2" && git push`
         │
         ▼ (GitHub / GitLab)
         │
 [ Machine B: Home Laptop / Remote Dev (9 PM) ]
   1. `git pull`
   2. Run `sdd resume` (or invoke skill /sdd-resume)
   3. AI Agent immediately receives 100% full context (<1500 tokens):
      - Active Stage: 05_CODING
      - Current Task: TASK-03 (Implement Token Refresh)
      - Key ADRs & Invariants to uphold
      - No context loss, zero hallucination!
```

---

## 6. CLI Commands Reference (`sdd`)

```bash
# Initialize SDD workspace
sdd init [--name <projectName>]

# Feature Management
sdd feature new <feature-id> "<Feature Title>"
sdd feature list
sdd feature select <feature-id>

# Stage & Quality Gates Navigation
sdd stage status                     # Check active stage and next gate
sdd stage next                       # Validate quality gate & advance
sdd stage set <01_HLD|02_LLD|...>    # Manually jump to a stage

# Task Management
sdd task list                        # View tasks and progress
sdd task next                        # Find next executable task based on dependencies
sdd task start <task-id>             # Mark task in-progress
sdd task complete <task-id> [--notes "<notes>"] # Mark task completed

# Session Resume & Context Injection
sdd resume                           # Generate ultra-compact continuing context prompt
```

---

## 7. Antigravity Custom Skills Suite

| Skill Name | Purpose | Trigger / Usage |
| :--- | :--- | :--- |
| `sdd-init` | Scaffolds `.sdd/` and baseline config. | When bootstrapping a project. |
| `sdd-hld` | Guides HLD interview, trade-off matrix, and ADR logging. | Stage 01. |
| `sdd-lld` | Guides data schemas, API contracts, and interface typing. | Stage 02. |
| `sdd-spec` | Guides step-by-step algorithms, edge cases, and invariants. | Stage 03. |
| `sdd-tasks` | Breaks spec into atomic tasks with test criteria. | Stage 04. |
| `sdd-coding` | Enforces Red ➔ Green ➔ Refactor TDD coding cycle. | Stage 05. |
| `sdd-review` | Audits code against spec requirements and invariants. | Stage 06. |
| `sdd-verify` | Collects terminal test execution logs and verification evidence. | Stage 07. |
| `sdd-handoff` | Generates handoff summary and updates long-term memory. | Stage 08. |
| `sdd-resume` | Reads `.sdd/state.json` and outputs ultra-compact prompt. | Starting a new session. |

---

## 8. Agent Rulebooks & IDE Integration

- **[`GEMINI.md`](GEMINI.md)**: Strict rules for Google Antigravity AI assistant.
- **[`AGENTS.md`](AGENTS.md)**: Protocol for generic multi-agent setups.
- **[`.cursorrules`](.cursorrules)**: Invariant enforcement for Cursor IDE.

---

## 9. Testing & Build

```bash
# Run full Vitest test suite (9 test suites, 17 tests)
npm test

# Build TypeScript to dist/
npm run build
```

---

## 📜 License
MIT License. Free to use, modify, and distribute across all your projects.
