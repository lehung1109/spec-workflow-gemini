# AI Spec-Driven Development (SDD) Workflow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete AI Spec-Driven Development (SDD) Workflow system featuring an 8-stage lifecycle engine (HLD, LLD, Spec, Tasks, Coding TDD, Review, Verification, Handoff/Memory), TypeScript CLI `sdd`, Antigravity Custom Skills suite, and rulebooks.

**Architecture:** A modular TypeScript core engine (`src/core/`) containing a stage state machine, context/memory snapshot builder, task manager, and validator, exposed via a clean CLI (`src/bin/sdd.ts`), paired with a comprehensive suite of 10 Antigravity custom skills (`.gemini/skills/`) and rulebooks (`GEMINI.md`, `AGENTS.md`, `.cursorrules`).

**Tech Stack:** Node.js, TypeScript, Vitest, Commander/picocolors for CLI, JSON Schema validation.

**Spec:** [docs/superpowers/specs/2026-08-14-spec-driven-development-workflow-design.md](file:///C:/Users/HuLK/projects/spec-workflow/docs/superpowers/specs/2026-08-14-spec-driven-development-workflow-design.md)

## Global Constraints

- Runtime: Node.js >= 18.0.0
- Language: TypeScript (strict mode enabled)
- Output format for context resumes: High-density markdown < 1500 tokens
- Zero external native binaries required (pure TypeScript/Node.js)
- All custom skills must comply with Antigravity `SKILL.md` format (YAML frontmatter + markdown)

---

### Task 1: Project Setup, TypeScript Toolchain, Package Manifest & Vitest Configuration

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vitest.config.ts`
- Test: `tests/setup.test.ts`

**Interfaces:**
- Produces: Working Node.js / TypeScript build & Vitest test runner

- [ ] **Step 1: Write the failing test**

```typescript
// tests/setup.test.ts
import { describe, it, expect } from 'vitest';

describe('Project Setup & Environment', () => {
  it('should run tests in a TypeScript environment', () => {
    const isReady: boolean = true;
    expect(isReady).toBe(true);
  });
});
```

- [ ] **Step 2: Create package.json and tsconfig.json**

```json
// package.json
{
  "name": "spec-workflow",
  "version": "1.0.0",
  "description": "AI Spec-Driven Development (SDD) Workflow Framework",
  "main": "dist/index.js",
  "bin": {
    "sdd": "./dist/bin/sdd.js"
  },
  "scripts": {
    "build": "tsc",
    "test": "vitest run",
    "test:watch": "vitest",
    "sdd": "tsx src/bin/sdd.ts"
  },
  "keywords": ["ai", "sdd", "spec-driven-development", "antigravity", "workflow"],
  "author": "Antigravity",
  "license": "MIT",
  "dependencies": {
    "commander": "^12.1.0",
    "picocolors": "^1.0.1"
  },
  "devDependencies": {
    "@types/node": "^20.14.9",
    "tsx": "^4.16.2",
    "typescript": "^5.5.2",
    "vitest": "^1.6.0"
  }
}
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "tests"]
}
```

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
  },
});
```

- [ ] **Step 3: Install dependencies & run test**

Run: `npm install; npm test`
Expected: PASS (1 test passing)

- [ ] **Step 4: Commit**

```bash
git add package.json tsconfig.json vitest.config.ts tests/setup.test.ts package-lock.json
git commit -m "chore: initialize project with TypeScript and Vitest configuration"
```

---

### Task 2: Core Types & Interfaces (`src/types/index.ts`)

**Files:**
- Create: `src/types/index.ts`
- Test: `tests/types.test.ts`

**Interfaces:**
- Produces: `SDDStage`, `SDDState`, `SDDConfig`, `TaskItem`, `ADRRecord`, `HandoffData`, `QualityGateResult`

- [ ] **Step 1: Write the failing test for type validation helpers**

```typescript
// tests/types.test.ts
import { describe, it, expect } from 'vitest';
import { STAGES, isValidStage, SDDStage } from '../src/types/index.js';

describe('Core Types & Stages', () => {
  it('should list all 8 stages in correct sequential order', () => {
    expect(STAGES).toEqual([
      '01_HLD',
      '02_LLD',
      '03_SPEC',
      '04_TASKS',
      '05_CODING',
      '06_REVIEW',
      '07_VERIFY',
      '08_HANDOFF',
    ]);
  });

  it('should validate valid stage strings', () => {
    expect(isValidStage('01_HLD')).toBe(true);
    expect(isValidStage('05_CODING')).toBe(true);
    expect(isValidStage('INVALID_STAGE')).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test tests/types.test.ts`
Expected: FAIL (Cannot find module `../src/types/index.js`)

- [ ] **Step 3: Implement `src/types/index.ts`**

```typescript
// src/types/index.ts

export const STAGES = [
  '01_HLD',
  '02_LLD',
  '03_SPEC',
  '04_TASKS',
  '05_CODING',
  '06_REVIEW',
  '07_VERIFY',
  '08_HANDOFF',
] as const;

export type SDDStage = typeof STAGES[number];

export function isValidStage(stage: string): stage is SDDStage {
  return STAGES.includes(stage as SDDStage);
}

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'blocked';

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  targetFiles: string[];
  testFiles: string[];
  dependencies: string[];
  notes?: string;
}

export interface SDDState {
  version: string;
  activeFeature: string | null;
  stage: SDDStage;
  currentTaskId: string | null;
  completedTasks: string[];
  lastUpdated: string;
}

export interface SDDConfig {
  projectName: string;
  version: string;
  testRunner: string;
  linter: string;
  enforceTDD: boolean;
  enforceEvidence: boolean;
}

export interface ADRRecord {
  id: string;
  title: string;
  date: string;
  status: 'PROPOSED' | 'ACCEPTED' | 'REJECTED' | 'SUPERSEDED';
  context: string;
  decision: string;
  consequences: string;
}

export interface HandoffData {
  featureId: string;
  featureTitle: string;
  stage: SDDStage;
  summary: string;
  completedItems: string[];
  inProgressItems: string[];
  nextSteps: string[];
  blockers: string[];
  verificationEvidence?: string;
  generatedAt: string;
}

export interface QualityGateResult {
  passed: boolean;
  stage: SDDStage;
  reasons: string[];
  missingArtifacts: string[];
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test tests/types.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/types/index.ts tests/types.test.ts
git commit -m "feat: define core SDD types, stages, and data interfaces"
```

---

### Task 3: Template Engine & Built-in Markdown/JSON Templates

**Files:**
- Create: `src/core/template-engine.ts`
- Create: `src/templates/hld-template.md`
- Create: `src/templates/lld-template.md`
- Create: `src/templates/spec-template.md`
- Create: `src/templates/tasks-template.json`
- Create: `src/templates/review-template.md`
- Create: `src/templates/verification-template.md`
- Create: `src/templates/handoff-template.md`
- Test: `tests/template-engine.test.ts`

**Interfaces:**
- Consumes: `src/types/index.ts`
- Produces: `renderTemplate(templateName: string, data: Record<string, any>): string`

- [ ] **Step 1: Write the failing test**

```typescript
// tests/template-engine.test.ts
import { describe, it, expect } from 'vitest';
import { TemplateEngine } from '../src/core/template-engine.js';

describe('TemplateEngine', () => {
  it('should render HLD template with variable substitutions', () => {
    const engine = new TemplateEngine();
    const result = engine.render('hld', {
      featureId: 'auth-jwt',
      featureTitle: 'JWT Authentication Flow',
      date: '2026-08-14',
    });
    expect(result).toContain('# High-Level Design (HLD): JWT Authentication Flow');
    expect(result).toContain('Feature ID: auth-jwt');
  });

  it('should render default tasks json template', () => {
    const engine = new TemplateEngine();
    const result = engine.render('tasks-json', {
      featureId: 'auth-jwt',
    });
    const parsed = JSON.parse(result);
    expect(Array.isArray(parsed.tasks)).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test tests/template-engine.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement templates and `src/core/template-engine.ts`**

```typescript
// src/core/template-engine.ts
export class TemplateEngine {
  private templates: Map<string, string> = new Map();

  constructor() {
    this.registerDefaults();
  }

  private registerDefaults() {
    this.templates.set('hld', `# High-Level Design (HLD): {{featureTitle}}

**Feature ID:** {{featureId}}  
**Date:** {{date}}  
**Status:** DRAFT / IN_REVIEW / APPROVED

---

## 1. Problem Statement & Scope
- **Problem:** Describe the user problem or architectural requirement.
- **In Scope:** What is included in this feature.
- **Out of Scope:** Explicit non-goals.

## 2. System Context & Architecture
- **Component Diagram:** Mermaid diagram showing container & components.
- **Data Flow:** High-level interactions.

## 3. Alternative Approaches Evaluated
| Approach | Pros | Cons | Recommendation |
| :--- | :--- | :--- | :--- |
| Approach 1 | ... | ... | (Selected / Alternate) |
| Approach 2 | ... | ... | ... |

## 4. Architecture Decision Record (ADR)
- **Decision:** Selected architectural pattern and justification.
- **Consequences:** Impact on security, performance, scalability.
`);

    this.templates.set('lld', `# Low-Level Design (LLD): {{featureTitle}}

**Feature ID:** {{featureId}}  
**Date:** {{date}}

---

## 1. Data Models & Schemas
- Type definitions, database schemas, JSON schemas.

## 2. API & Component Interfaces
- Function signatures, endpoints, request/response contracts.

## 3. State Machines & Error Handling
- State transitions, error codes, fallback mechanisms.
`);

    this.templates.set('spec', `# Implementation Specification: {{featureTitle}}

**Feature ID:** {{featureId}}  
**Date:** {{date}}

---

## 1. Step-by-Step Execution Algorithm
Detailed logic steps without ambiguity.

## 2. Edge Cases & Boundary Conditions
1. Edge Case 1: Behavior description
2. Edge Case 2: Behavior description

## 3. System Invariants
Rules that must NEVER be violated during execution.
`);

    this.templates.set('tasks-json', JSON.stringify({
      featureId: '{{featureId}}',
      tasks: [
        {
          id: 'TASK-01',
          title: 'Setup test fixtures and scaffolding',
          description: 'Create initial test file and baseline interface',
          status: 'pending',
          targetFiles: [],
          testFiles: [],
          dependencies: [],
        }
      ]
    }, null, 2));

    this.templates.set('review', `# Code Review & Spec Conformance: {{featureTitle}}

**Feature ID:** {{featureId}}  
**Date:** {{date}}

---

## 1. Spec Compliance Audit
- [ ] Meets all requirements in 03-implementation-spec.md
- [ ] No invariant violations
- [ ] Edge cases handled properly

## 2. Code Quality & Security
- [ ] Clean type safety (no unwanted 'any')
- [ ] Unit & Integration tests passing
`);

    this.templates.set('verification', `# Verification Evidence: {{featureTitle}}

**Feature ID:** {{featureId}}  
**Date:** {{date}}

---

## 1. Test Suite Execution Output
\`\`\`bash
# Real execution logs
\`\`\`

## 2. Verification Verdict
- Status: PASSED / FAILED
`);

    this.templates.set('handoff', `# Handoff Summary: {{featureTitle}}

**Feature ID:** {{featureId}}  
**Date:** {{date}}  
**Current Stage:** {{stage}}

---

## 1. What was accomplished
{{summary}}

## 2. Next Steps
{{nextSteps}}

## 3. Continuing Context Prompt
To resume work on this feature in a new session:
Run \`npx sdd resume\` or load the context snapshot from \`.sdd/memory/context-snapshot.md\`.
`);
  }

  public render(templateName: string, data: Record<string, any>): string {
    let template = this.templates.get(templateName);
    if (!template) {
      throw new Error(`Template '${templateName}' not found.`);
    }

    for (const [key, value] of Object.entries(data)) {
      const regex = new RegExp(`{{${key}}}`, 'g');
      template = template.replace(regex, String(value));
    }
    return template;
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test tests/template-engine.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/core/template-engine.ts tests/template-engine.test.ts
git commit -m "feat: implement template engine and default SDD markdown/JSON templates"
```

---

### Task 4: State Machine & Stage Transition Engine (`src/core/state-machine.ts`)

**Files:**
- Create: `src/core/state-machine.ts`
- Test: `tests/state-machine.test.ts`

**Interfaces:**
- Consumes: `src/types/index.ts`, `src/core/validator.ts`
- Produces: `StateMachine` class with `canTransitionTo()`, `transitionTo()`, `getNextStage()`, `getPreviousStage()`

- [ ] **Step 1: Write the failing test**

```typescript
// tests/state-machine.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { StateMachine } from '../src/core/state-machine.js';
import { SDDState } from '../src/types/index.js';

describe('StateMachine', () => {
  let state: SDDState;
  let sm: StateMachine;

  beforeEach(() => {
    state = {
      version: '1.0.0',
      activeFeature: 'auth-jwt',
      stage: '01_HLD',
      currentTaskId: null,
      completedTasks: [],
      lastUpdated: new Date().toISOString(),
    };
    sm = new StateMachine();
  });

  it('should identify the correct next sequential stage', () => {
    expect(sm.getNextStage('01_HLD')).toBe('02_LLD');
    expect(sm.getNextStage('02_LLD')).toBe('03_SPEC');
    expect(sm.getNextStage('07_VERIFY')).toBe('08_HANDOFF');
    expect(sm.getNextStage('08_HANDOFF')).toBe(null);
  });

  it('should allow valid transition to the next stage', () => {
    const next = sm.transition(state, '02_LLD');
    expect(next.stage).toBe('02_LLD');
  });

  it('should reject skipping stages when strict gating is enabled', () => {
    expect(() => sm.transition(state, '05_CODING', { strict: true })).toThrow(
      /Cannot skip stage/
    );
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test tests/state-machine.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement `src/core/state-machine.ts`**

```typescript
// src/core/state-machine.ts
import { SDDStage, SDDState, STAGES } from '../types/index.js';

export interface TransitionOptions {
  strict?: boolean;
}

export class StateMachine {
  public getNextStage(current: SDDStage): SDDStage | null {
    const currentIndex = STAGES.indexOf(current);
    if (currentIndex === -1 || currentIndex === STAGES.length - 1) {
      return null;
    }
    return STAGES[currentIndex + 1];
  }

  public getPreviousStage(current: SDDStage): SDDStage | null {
    const currentIndex = STAGES.indexOf(current);
    if (currentIndex <= 0) {
      return null;
    }
    return STAGES[currentIndex - 1];
  }

  public canTransition(current: SDDStage, target: SDDStage, strict = true): boolean {
    const currentIndex = STAGES.indexOf(current);
    const targetIndex = STAGES.indexOf(target);

    if (currentIndex === -1 || targetIndex === -1) {
      return false;
    }

    if (strict) {
      // Strict: can only move forward 1 step or move backward to redo
      return targetIndex === currentIndex + 1 || targetIndex < currentIndex;
    }

    return true;
  }

  public transition(state: SDDState, target: SDDStage, options: TransitionOptions = { strict: true }): SDDState {
    const strict = options.strict ?? true;
    if (!this.canTransition(state.stage, target, strict)) {
      throw new Error(`Cannot skip stage: cannot transition from ${state.stage} to ${target} in strict mode.`);
    }

    return {
      ...state,
      stage: target,
      lastUpdated: new Date().toISOString(),
    };
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test tests/state-machine.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/core/state-machine.ts tests/state-machine.test.ts
git commit -m "feat: implement stage state machine with strict gating"
```

---

### Task 5: Task Manager & Dependency Resolver (`src/core/task-manager.ts`)

**Files:**
- Create: `src/core/task-manager.ts`
- Test: `tests/task-manager.test.ts`

**Interfaces:**
- Consumes: `src/types/index.ts`
- Produces: `TaskManager` class (addTask, startTask, completeTask, getNextExecutableTask, resolveDependencies)

- [ ] **Step 1: Write the failing test**

```typescript
// tests/task-manager.test.ts
import { describe, it, expect } from 'vitest';
import { TaskManager } from '../src/core/task-manager.js';
import { TaskItem } from '../src/types/index.js';

describe('TaskManager', () => {
  it('should manage task lifecycle and resolve dependencies', () => {
    const tm = new TaskManager();
    const tasks: TaskItem[] = [
      {
        id: 'TASK-01',
        title: 'Init DB Schema',
        description: 'Create DB tables',
        status: 'pending',
        targetFiles: ['src/db.ts'],
        testFiles: ['tests/db.test.ts'],
        dependencies: [],
      },
      {
        id: 'TASK-02',
        title: 'Auth Repository',
        description: 'Implement auth queries',
        status: 'pending',
        targetFiles: ['src/auth.ts'],
        testFiles: ['tests/auth.test.ts'],
        dependencies: ['TASK-01'],
      },
    ];

    tm.loadTasks(tasks);

    // TASK-01 should be executable, TASK-02 blocked by TASK-01
    expect(tm.getNextExecutableTask()?.id).toBe('TASK-01');

    tm.startTask('TASK-01');
    expect(tm.getTask('TASK-01')?.status).toBe('in_progress');

    tm.completeTask('TASK-01', 'Schema created and tested');
    expect(tm.getTask('TASK-01')?.status).toBe('completed');

    // Now TASK-02 should be unblocked and executable
    expect(tm.getNextExecutableTask()?.id).toBe('TASK-02');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test tests/task-manager.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement `src/core/task-manager.ts`**

```typescript
// src/core/task-manager.ts
import { TaskItem, TaskStatus } from '../types/index.js';

export class TaskManager {
  private tasks: Map<string, TaskItem> = new Map();

  public loadTasks(taskList: TaskItem[]): void {
    this.tasks.clear();
    for (const t of taskList) {
      this.tasks.set(t.id, { ...t });
    }
  }

  public getAllTasks(): TaskItem[] {
    return Array.from(this.tasks.values());
  }

  public getTask(id: string): TaskItem | undefined {
    return this.tasks.get(id);
  }

  public addTask(task: TaskItem): void {
    if (this.tasks.has(task.id)) {
      throw new Error(`Task with id '${task.id}' already exists.`);
    }
    this.tasks.set(task.id, task);
  }

  public startTask(id: string): TaskItem {
    const task = this.tasks.get(id);
    if (!task) {
      throw new Error(`Task '${id}' not found.`);
    }

    // Check if dependencies are completed
    const uncompletedDeps = task.dependencies.filter(depId => {
      const dep = this.tasks.get(depId);
      return !dep || dep.status !== 'completed';
    });

    if (uncompletedDeps.length > 0) {
      throw new Error(`Cannot start task '${id}': unmet dependencies [${uncompletedDeps.join(', ')}].`);
    }

    task.status = 'in_progress';
    return task;
  }

  public completeTask(id: string, notes?: string): TaskItem {
    const task = this.tasks.get(id);
    if (!task) {
      throw new Error(`Task '${id}' not found.`);
    }

    task.status = 'completed';
    if (notes) {
      task.notes = notes;
    }
    return task;
  }

  public getNextExecutableTask(): TaskItem | null {
    for (const task of this.tasks.values()) {
      if (task.status === 'in_progress') {
        return task;
      }
    }

    for (const task of this.tasks.values()) {
      if (task.status === 'pending') {
        const canRun = task.dependencies.every(depId => {
          const dep = this.tasks.get(depId);
          return dep && dep.status === 'completed';
        });
        if (canRun) {
          return task;
        }
      }
    }
    return null;
  }

  public toMarkdown(): string {
    const list = this.getAllTasks();
    let md = '# Feature Tasks List\n\n';
    for (const t of list) {
      const mark = t.status === 'completed' ? '[x]' : '[ ]';
      md += `- ${mark} **${t.id}: ${t.title}** (Status: ${t.status})\n`;
      md += `  - Description: ${t.description}\n`;
      md += `  - Target Files: ${t.targetFiles.join(', ') || 'N/A'}\n`;
      md += `  - Dependencies: ${t.dependencies.join(', ') || 'None'}\n`;
      if (t.notes) md += `  - Notes: ${t.notes}\n`;
      md += '\n';
    }
    return md;
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test tests/task-manager.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/core/task-manager.ts tests/task-manager.test.ts
git commit -m "feat: implement task manager and dependency resolution engine"
```

---

### Task 6: Memory & Continuing Context Engine (`src/core/context-manager.ts` & `src/core/memory-manager.ts`)

**Files:**
- Create: `src/core/memory-manager.ts`
- Create: `src/core/context-manager.ts`
- Test: `tests/context-manager.test.ts`

**Interfaces:**
- Consumes: `src/types/index.ts`, `src/core/task-manager.ts`
- Produces: `ContextManager` (buildContextSnapshot, generateResumePrompt), `MemoryManager` (addADR, listInvariants)

- [ ] **Step 1: Write the failing test**

```typescript
// tests/context-manager.test.ts
import { describe, it, expect } from 'vitest';
import { ContextManager } from '../src/core/context-manager.js';
import { MemoryManager } from '../src/core/memory-manager.js';
import { SDDState } from '../src/types/index.js';

describe('Context & Memory Engine', () => {
  it('should generate an ultra-compact resume prompt for AI Agent', () => {
    const memory = new MemoryManager();
    memory.addADR({
      id: 'ADR-001',
      title: 'Use TypeScript strict mode',
      date: '2026-08-14',
      status: 'ACCEPTED',
      context: 'Type safety is critical',
      decision: 'Enforce strict: true',
      consequences: 'Zero implicit any',
    });

    const state: SDDState = {
      version: '1.0.0',
      activeFeature: 'auth-jwt',
      stage: '05_CODING',
      currentTaskId: 'TASK-02',
      completedTasks: ['TASK-01'],
      lastUpdated: '2026-08-14T12:00:00Z',
    };

    const ctx = new ContextManager(memory);
    const resumePrompt = ctx.generateResumePrompt({
      state,
      featureTitle: 'JWT Authentication',
      currentTaskTitle: 'Implement Token Signing',
      targetFiles: ['src/jwt.ts'],
      testFiles: ['tests/jwt.test.ts'],
    });

    expect(resumePrompt).toContain('# SDD RESUME CONTEXT: JWT Authentication');
    expect(resumePrompt).toContain('Active Stage: 05_CODING');
    expect(resumePrompt).toContain('Current Task: TASK-02');
    expect(resumePrompt).toContain('ADR-001');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test tests/context-manager.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement `src/core/memory-manager.ts` & `src/core/context-manager.ts`**

```typescript
// src/core/memory-manager.ts
import { ADRRecord } from '../types/index.js';

export class MemoryManager {
  private adrs: ADRRecord[] = [];
  private invariants: string[] = [];
  private patterns: string[] = [];

  public addADR(adr: ADRRecord): void {
    this.adrs.push(adr);
  }

  public getADRs(): ADRRecord[] {
    return [...this.adrs];
  }

  public addInvariant(invariant: string): void {
    this.invariants.push(invariant);
  }

  public getInvariants(): string[] {
    return [...this.invariants];
  }

  public addPattern(pattern: string): void {
    this.patterns.push(pattern);
  }

  public getPatterns(): string[] {
    return [...this.patterns];
  }

  public formatADRMarkdown(): string {
    let md = '# Architecture Decision Records (ADRs)\n\n';
    for (const adr of this.adrs) {
      md += `## ${adr.id}: ${adr.title} (${adr.status})\n`;
      md += `**Date:** ${adr.date}\n\n`;
      md += `**Context:** ${adr.context}\n\n`;
      md += `**Decision:** ${adr.decision}\n\n`;
      md += `**Consequences:** ${adr.consequences}\n\n---\n\n`;
    }
    return md;
  }
}
```

```typescript
// src/core/context-manager.ts
import { SDDState } from '../types/index.js';
import { MemoryManager } from './memory-manager.js';

export interface ResumePromptOptions {
  state: SDDState;
  featureTitle: string;
  currentTaskTitle?: string;
  targetFiles?: string[];
  testFiles?: string[];
  handoffSummary?: string;
}

export class ContextManager {
  constructor(private memory: MemoryManager) {}

  public generateResumePrompt(opts: ResumePromptOptions): string {
    const { state, featureTitle, currentTaskTitle, targetFiles, testFiles, handoffSummary } = opts;

    const adrList = this.memory.getADRs();
    const adrSnippet = adrList.length > 0 
      ? adrList.map(a => `- **${a.id}**: ${a.title} (${a.decision})`).join('\n')
      : 'None';

    const invariants = this.memory.getInvariants();
    const invSnippet = invariants.length > 0
      ? invariants.map(i => `- ${i}`).join('\n')
      : 'Follow standard spec requirements and invariants.';

    return `# SDD RESUME CONTEXT: ${featureTitle}
**Feature ID:** ${state.activeFeature} | **Active Stage:** ${state.stage}
**Last Updated:** ${state.lastUpdated}

---

## 1. Current State & Cursor
- **Active Task:** ${state.currentTaskId || 'None'} ${currentTaskTitle ? `(${currentTaskTitle})` : ''}
- **Completed Tasks:** ${state.completedTasks.join(', ') || 'None'}
- **Target Files:** ${targetFiles?.join(', ') || 'See task spec'}
- **Test Files:** ${testFiles?.join(', ') || 'See task spec'}

## 2. Key Architecture Decisions (ADRs)
${adrSnippet}

## 3. System Invariants (Must Never Violate)
${invSnippet}

## 4. Latest Handoff / Progress Note
${handoffSummary || 'Continue implementing current active task with TDD.'}

## 5. Next Immediate Action for AI Agent
1. If in \`05_CODING\`: Run the failing test for the active task (\`npm test\`), write minimal implementation, verify pass, and commit.
2. If in review or verification: Follow the stage quality gates before transitioning.
`;
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test tests/context-manager.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/core/memory-manager.ts src/core/context-manager.ts tests/context-manager.test.ts
git commit -m "feat: implement memory manager and context resume prompt builder"
```

---

### Task 7: Quality Gate Validator Engine (`src/core/validator.ts`)

**Files:**
- Create: `src/core/validator.ts`
- Test: `tests/validator.test.ts`

**Interfaces:**
- Consumes: `src/types/index.ts`, file system check helpers
- Produces: `QualityGateValidator` class (validateGate, checkArtifacts, checkNoPlaceholders)

- [ ] **Step 1: Write the failing test**

```typescript
// tests/validator.test.ts
import { describe, it, expect } from 'vitest';
import { QualityGateValidator } from '../src/core/validator.js';

describe('QualityGateValidator', () => {
  it('should detect placeholder red flags in content', () => {
    const validator = new QualityGateValidator();
    const contentWithPlaceholders = 'Step 1: TBD\nStep 2: implement later';
    const result = validator.checkNoPlaceholders(contentWithPlaceholders);
    expect(result.valid).toBe(false);
    expect(result.foundPlaceholders).toContain('TBD');
  });

  it('should pass content without placeholders', () => {
    const validator = new QualityGateValidator();
    const cleanContent = 'Step 1: Write test in tests/auth.test.ts\nStep 2: Implement jwt signing';
    const result = validator.checkNoPlaceholders(cleanContent);
    expect(result.valid).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test tests/validator.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement `src/core/validator.ts`**

```typescript
// src/core/validator.ts
import { SDDStage, QualityGateResult } from '../types/index.js';

export class QualityGateValidator {
  private placeholderPatterns = [
    /\bTBD\b/i,
    /\bTODO\b/i,
    /\bimplement later\b/i,
    /\bfill in details\b/i,
    /\bplaceholder\b/i,
  ];

  public checkNoPlaceholders(content: string): { valid: boolean; foundPlaceholders: string[] } {
    const found: string[] = [];
    for (const pattern of this.placeholderPatterns) {
      const match = content.match(pattern);
      if (match) {
        found.push(match[0]);
      }
    }
    return {
      valid: found.length === 0,
      foundPlaceholders: found,
    };
  }

  public validateStageGate(stage: SDDStage, existingFiles: string[]): QualityGateResult {
    const missing: string[] = [];
    const reasons: string[] = [];

    switch (stage) {
      case '01_HLD':
        if (!existingFiles.some(f => f.endsWith('01-hld.md'))) {
          missing.push('01-hld.md');
          reasons.push('High-Level Design artifact (01-hld.md) is missing.');
        }
        break;
      case '02_LLD':
        if (!existingFiles.some(f => f.endsWith('02-lld.md'))) {
          missing.push('02-lld.md');
          reasons.push('Low-Level Design artifact (02-lld.md) is missing.');
        }
        break;
      case '03_SPEC':
        if (!existingFiles.some(f => f.endsWith('03-implementation-spec.md'))) {
          missing.push('03-implementation-spec.md');
          reasons.push('Implementation Spec artifact (03-implementation-spec.md) is missing.');
        }
        break;
      case '04_TASKS':
        if (!existingFiles.some(f => f.endsWith('04-tasks.json') || f.endsWith('04-tasks.md'))) {
          missing.push('04-tasks.json/md');
          reasons.push('Task breakdown artifact (04-tasks.json/md) is missing.');
        }
        break;
      case '06_REVIEW':
        if (!existingFiles.some(f => f.endsWith('05-reviews.md'))) {
          missing.push('05-reviews.md');
          reasons.push('Review report artifact (05-reviews.md) is missing.');
        }
        break;
      case '07_VERIFY':
        if (!existingFiles.some(f => f.endsWith('06-verification.md'))) {
          missing.push('06-verification.md');
          reasons.push('Verification evidence artifact (06-verification.md) is missing.');
        }
        break;
    }

    return {
      passed: missing.length === 0,
      stage,
      reasons,
      missingArtifacts: missing,
    };
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test tests/validator.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/core/validator.ts tests/validator.test.ts
git commit -m "feat: implement quality gate validator and placeholder detection"
```

---

### Task 8: Storage Manager & CLI Commands Implementation (`src/core/storage.ts`, `src/commands/*`, `src/bin/sdd.ts`)

**Files:**
- Create: `src/core/storage.ts`
- Create: `src/commands/init.ts`
- Create: `src/commands/feature.ts`
- Create: `src/commands/stage.ts`
- Create: `src/commands/task.ts`
- Create: `src/commands/resume.ts`
- Create: `src/commands/handoff.ts`
- Create: `src/bin/sdd.ts`
- Test: `tests/storage.test.ts`

**Interfaces:**
- Consumes: All core components
- Produces: CLI tool `sdd` with all subcommands

- [ ] **Step 1: Write the failing test for StorageManager**

```typescript
// tests/storage.test.ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { StorageManager } from '../src/core/storage.js';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('StorageManager', () => {
  const testDir = path.join(process.cwd(), '.tmp-sdd-test');

  beforeEach(() => {
    if (fs.existsSync(testDir)) fs.rmSync(testDir, { recursive: true, force: true });
  });

  afterEach(() => {
    if (fs.existsSync(testDir)) fs.rmSync(testDir, { recursive: true, force: true });
  });

  it('should initialize .sdd structure and persist state', () => {
    const storage = new StorageManager(testDir);
    storage.init('Test Project');

    expect(storage.isInitialized()).toBe(true);
    const state = storage.loadState();
    expect(state.stage).toBe('01_HLD');
  });
});
```

- [ ] **Step 2: Implement `src/core/storage.ts`**

```typescript
// src/core/storage.ts
import * as fs from 'node:fs';
import * as path from 'node:path';
import { SDDConfig, SDDState, TaskItem } from '../types/index.js';
import { TemplateEngine } from './template-engine.js';

export class StorageManager {
  private baseDir: string;
  private sddDir: string;
  private templateEngine: TemplateEngine;

  constructor(baseDir = process.cwd()) {
    this.baseDir = baseDir;
    this.sddDir = path.join(baseDir, '.sdd');
    this.templateEngine = new TemplateEngine();
  }

  public isInitialized(): boolean {
    return fs.existsSync(this.sddDir) && fs.existsSync(path.join(this.sddDir, 'state.json'));
  }

  public init(projectName: string): void {
    if (!fs.existsSync(this.sddDir)) {
      fs.mkdirSync(this.sddDir, { recursive: true });
    }

    const subdirs = ['features', 'memory', 'templates'];
    for (const d of subdirs) {
      const p = path.join(this.sddDir, d);
      if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
    }

    const config: SDDConfig = {
      projectName,
      version: '1.0.0',
      testRunner: 'npm test',
      linter: 'npm run lint',
      enforceTDD: true,
      enforceEvidence: true,
    };

    const state: SDDState = {
      version: '1.0.0',
      activeFeature: null,
      stage: '01_HLD',
      currentTaskId: null,
      completedTasks: [],
      lastUpdated: new Date().toISOString(),
    };

    fs.writeFileSync(path.join(this.sddDir, 'config.json'), JSON.stringify(config, null, 2));
    fs.writeFileSync(path.join(this.sddDir, 'state.json'), JSON.stringify(state, null, 2));
    fs.writeFileSync(path.join(this.sddDir, 'memory', 'decisions.md'), '# Architecture Decision Records (ADRs)\n\n');
    fs.writeFileSync(path.join(this.sddDir, 'memory', 'invariants.md'), '# System Invariants\n\n');
    fs.writeFileSync(path.join(this.sddDir, 'memory', 'patterns.md'), '# Project Patterns & Conventions\n\n');
  }

  public loadState(): SDDState {
    const raw = fs.readFileSync(path.join(this.sddDir, 'state.json'), 'utf-8');
    return JSON.parse(raw);
  }

  public saveState(state: SDDState): void {
    fs.writeFileSync(path.join(this.sddDir, 'state.json'), JSON.stringify(state, null, 2));
  }

  public createFeature(featureId: string, featureTitle: string): void {
    const featDir = path.join(this.sddDir, 'features', featureId);
    if (!fs.existsSync(featDir)) {
      fs.mkdirSync(featDir, { recursive: true });
    }

    const date = new Date().toISOString().split('T')[0];
    const data = { featureId, featureTitle, date, stage: '01_HLD', summary: '', nextSteps: '' };

    fs.writeFileSync(path.join(featDir, '01-hld.md'), this.templateEngine.render('hld', data));
    fs.writeFileSync(path.join(featDir, '02-lld.md'), this.templateEngine.render('lld', data));
    fs.writeFileSync(path.join(featDir, '03-implementation-spec.md'), this.templateEngine.render('spec', data));
    fs.writeFileSync(path.join(featDir, '04-tasks.json'), this.templateEngine.render('tasks-json', data));
    fs.writeFileSync(path.join(featDir, '05-reviews.md'), this.templateEngine.render('review', data));
    fs.writeFileSync(path.join(featDir, '06-verification.md'), this.templateEngine.render('verification', data));
    fs.writeFileSync(path.join(featDir, '07-handoff.md'), this.templateEngine.render('handoff', data));

    const state = this.loadState();
    state.activeFeature = featureId;
    state.stage = '01_HLD';
    state.currentTaskId = null;
    state.completedTasks = [];
    state.lastUpdated = new Date().toISOString();
    this.saveState(state);
  }

  public getFeatureFiles(featureId: string): string[] {
    const featDir = path.join(this.sddDir, 'features', featureId);
    if (!fs.existsSync(featDir)) return [];
    return fs.readdirSync(featDir);
  }
}
```

- [ ] **Step 3: Implement CLI commands and bin/sdd.ts**

```typescript
// src/bin/sdd.ts
#!/usr/bin/env node
import { Command } from 'commander';
import pc from 'picocolors';
import { StorageManager } from '../core/storage.js';
import { StateMachine } from '../core/state-machine.js';
import { QualityGateValidator } from '../core/validator.js';
import { MemoryManager } from '../core/memory-manager.js';
import { ContextManager } from '../core/context-manager.js';
import { isValidStage, SDDStage } from '../types/index.js';

const program = new Command();
const storage = new StorageManager();
const sm = new StateMachine();
const validator = new QualityGateValidator();

program
  .name('sdd')
  .description('AI Spec-Driven Development (SDD) Workflow Engine')
  .version('1.0.0');

program
  .command('init')
  .description('Initialize SDD workflow directory structure and templates')
  .option('-n, --name <name>', 'Project name', 'My Project')
  .action((opts) => {
    storage.init(opts.name);
    console.log(pc.green(`✔ Initialized SDD Workflow for "${opts.name}" in .sdd/`));
  });

program
  .command('feature')
  .description('Manage features')
  .argument('<action>', 'new | list | select')
  .argument('[id]', 'Feature ID')
  .argument('[title]', 'Feature Title')
  .action((action, id, title) => {
    if (!storage.isInitialized()) {
      console.log(pc.red('✖ SDD not initialized. Run `sdd init` first.'));
      return;
    }

    if (action === 'new') {
      if (!id || !title) {
        console.log(pc.red('✖ Please specify feature ID and title: `sdd feature new <id> "<title>"`'));
        return;
      }
      storage.createFeature(id, title);
      console.log(pc.green(`✔ Created feature "${title}" (${id}) and set to active.`));
    } else if (action === 'select') {
      if (!id) {
        console.log(pc.red('✖ Please specify feature ID to select.'));
        return;
      }
      const state = storage.loadState();
      state.activeFeature = id;
      storage.saveState(state);
      console.log(pc.green(`✔ Active feature set to "${id}".`));
    }
  });

program
  .command('stage')
  .description('Inspect or transition stages')
  .argument('<action>', 'status | next | set')
  .argument('[target]', 'Target stage (for set)')
  .action((action, target) => {
    if (!storage.isInitialized()) {
      console.log(pc.red('✖ SDD not initialized.'));
      return;
    }

    const state = storage.loadState();
    if (!state.activeFeature) {
      console.log(pc.yellow('⚠ No active feature selected. Use `sdd feature new` or `sdd feature select`.'));
      return;
    }

    if (action === 'status') {
      console.log(pc.cyan(`\nFeature: ${state.activeFeature}`));
      console.log(pc.bold(`Current Stage: ${state.stage}`));
      const next = sm.getNextStage(state.stage);
      console.log(`Next Stage: ${next || 'DONE'}\n`);
    } else if (action === 'next') {
      const next = sm.getNextStage(state.stage);
      if (!next) {
        console.log(pc.green('✔ All stages completed! Feature is finished.'));
        return;
      }

      const files = storage.getFeatureFiles(state.activeFeature);
      const gate = validator.validateStageGate(state.stage, files);
      if (!gate.passed) {
        console.log(pc.red(`✖ Cannot advance stage. Quality Gate Failed:`));
        gate.reasons.forEach(r => console.log(pc.red(`  - ${r}`)));
        return;
      }

      state.stage = next;
      state.lastUpdated = new Date().toISOString();
      storage.saveState(state);
      console.log(pc.green(`✔ Advanced to stage: ${next}`));
    } else if (action === 'set' && target) {
      if (!isValidStage(target)) {
        console.log(pc.red(`✖ Invalid stage '${target}'.`));
        return;
      }
      state.stage = target as SDDStage;
      state.lastUpdated = new Date().toISOString();
      storage.saveState(state);
      console.log(pc.green(`✔ Stage set to: ${target}`));
    }
  });

program
  .command('resume')
  .description('Generate continuing context prompt for AI Agent')
  .action(() => {
    if (!storage.isInitialized()) {
      console.log(pc.red('✖ SDD not initialized.'));
      return;
    }

    const state = storage.loadState();
    const memory = new MemoryManager();
    const ctx = new ContextManager(memory);

    const prompt = ctx.generateResumePrompt({
      state,
      featureTitle: state.activeFeature || 'Unnamed Feature',
    });

    console.log(prompt);
  });

program.parse(process.argv);
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test tests/storage.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/core/storage.ts src/bin/sdd.ts tests/storage.test.ts
git commit -m "feat: implement storage manager and sdd CLI binary"
```

---

### Task 9: Antigravity Custom Skills Suite (`.gemini/skills/*`)

**Files:**
- Create: `.gemini/skills/sdd-init/SKILL.md`
- Create: `.gemini/skills/sdd-hld/SKILL.md`
- Create: `.gemini/skills/sdd-lld/SKILL.md`
- Create: `.gemini/skills/sdd-spec/SKILL.md`
- Create: `.gemini/skills/sdd-tasks/SKILL.md`
- Create: `.gemini/skills/sdd-coding/SKILL.md`
- Create: `.gemini/skills/sdd-review/SKILL.md`
- Create: `.gemini/skills/sdd-verify/SKILL.md`
- Create: `.gemini/skills/sdd-handoff/SKILL.md`
- Create: `.gemini/skills/sdd-resume/SKILL.md`

**Interfaces:**
- Produces: 10 fully detailed Antigravity custom skills with YAML frontmatter.

- [ ] **Step 1: Create `.gemini/skills/sdd-init/SKILL.md`**

```markdown
---
name: sdd-init
description: Initialize SDD (Spec-Driven Development) workspace, directory structure, config, and templates.
---

# SDD Init Skill

Run `npx sdd init` or create `.sdd/` directory structure.
Ensure `config.json`, `state.json`, and memory directories are created.
```

- [ ] **Step 2: Create `.gemini/skills/sdd-hld/SKILL.md` & `.gemini/skills/sdd-lld/SKILL.md`**

```markdown
---
name: sdd-hld
description: High-Level Design stage. Explore architecture, system context, trade-offs, and record ADRs.
---

# SDD High-Level Design (Stage 01)

1. Understand user intent and scope boundaries.
2. Formulate 2-3 architectural approaches with trade-off analysis.
3. Record architectural decisions in `.sdd/memory/decisions.md`.
4. Populate `.sdd/features/<id>/01-hld.md`.
5. Require explicit user approval before moving to LLD.
```

```markdown
---
name: sdd-lld
description: Low-Level Design stage. Design data models, interfaces, APIs, state machines, and error handling.
---

# SDD Low-Level Design (Stage 02)

1. Define TypeScript interfaces and schemas.
2. Define API request/response contracts.
3. Populate `.sdd/features/<id>/02-lld.md`.
4. Ensure zero TBDs or vague types.
```

- [ ] **Step 3: Create `.gemini/skills/sdd-spec/SKILL.md` & `.gemini/skills/sdd-tasks/SKILL.md`**

```markdown
---
name: sdd-spec
description: Implementation Spec stage. Define step-by-step algorithms, edge cases, and system invariants.
---

# SDD Implementation Spec (Stage 03)

1. Write concrete algorithm steps.
2. List edge cases and boundary conditions.
3. Define system invariants in `.sdd/memory/invariants.md`.
4. Populate `.sdd/features/<id>/03-implementation-spec.md`.
```

```markdown
---
name: sdd-tasks
description: Task Breakdown stage. Divide spec into bite-sized atomic tasks with TDD criteria.
---

# SDD Task Breakdown (Stage 04)

1. Break spec into atomic tasks (1-2 files per task).
2. Each task must have: Target Files, Test Files, Dependencies.
3. Save to `.sdd/features/<id>/04-tasks.json` and `04-tasks.md`.
```

- [ ] **Step 4: Create `.gemini/skills/sdd-coding/SKILL.md`, `sdd-review/SKILL.md`, `sdd-verify/SKILL.md`, `sdd-handoff/SKILL.md`, `sdd-resume/SKILL.md`**

```markdown
---
name: sdd-coding
description: Coding stage with strict Test-Driven Development (TDD: Red -> Green -> Refactor).
---

# SDD Coding (Stage 05)

1. Pick next executable task (`sdd task start <id>`).
2. Red: Write failing test.
3. Green: Write minimal implementation to pass test.
4. Refactor: Clean up code while keeping test passing.
5. Commit task changes.
```

```markdown
---
name: sdd-review
description: Review stage. Audit code against spec requirements, types, and invariants.
---

# SDD Review (Stage 06)

1. Compare code 1-1 with `03-implementation-spec.md`.
2. Check invariant compliance.
3. Record review report in `05-reviews.md`.
```

```markdown
---
name: sdd-verify
description: Verification stage. Execute full automated tests and capture terminal evidence before claiming complete.
---

# SDD Verification (Stage 07)

1. Run full test suite: `npm test`.
2. Capture terminal output into `06-verification.md`.
3. Verify zero regressions.
```

```markdown
---
name: sdd-handoff
description: Handoff stage. Summarize progress, record ADRs, and create context snapshot.
---

# SDD Handoff (Stage 08)

1. Summarize completed items and blockers in `07-handoff.md`.
2. Sync ADRs to `.sdd/memory/decisions.md`.
3. Update `.sdd/state.json`.
```

```markdown
---
name: sdd-resume
description: Resume context stage. Read .sdd/state.json and inject compressed context for new session.
---

# SDD Resume Context

Run `npx sdd resume` to generate the prompt payload for the new session.
```

- [ ] **Step 5: Commit skills**

```bash
git add .gemini/skills/
git commit -m "feat: add complete suite of 10 Antigravity SDD custom skills"
```

---

### Task 10: AI Rulesets & Guidelines (`GEMINI.md`, `AGENTS.md`, `.cursorrules`)

**Files:**
- Create: `GEMINI.md`
- Create: `AGENTS.md`
- Create: `.cursorrules`

- [ ] **Step 1: Create GEMINI.md, AGENTS.md, .cursorrules**

```markdown
# GEMINI.md - Antigravity SDD Rulebook

You are bound by the Spec-Driven Development (SDD) Workflow:
1. **Never write implementation code without an approved Spec & Task Breakdown.**
2. **Follow TDD strictly (Red -> Green -> Refactor).**
3. **Always provide test execution evidence before claiming task completion.**
4. **Use .sdd/ and skills (sdd-hld, sdd-lld, sdd-spec, sdd-tasks, sdd-coding, sdd-review, sdd-verify, sdd-handoff, sdd-resume).**
```

- [ ] **Step 2: Commit rule files**

```bash
git add GEMINI.md AGENTS.md .cursorrules
git commit -m "docs: add AI assistant rulesets for Antigravity, Cursor, and generic agents"
```

---

### Task 11: End-to-End Workflow Verification & Example Walkthrough

**Files:**
- Test: `tests/e2e-workflow.test.ts`

- [ ] **Step 1: Write E2E integration test verifying complete lifecycle**

```typescript
// tests/e2e-workflow.test.ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { StorageManager } from '../src/core/storage.js';
import { StateMachine } from '../src/core/state-machine.js';
import { QualityGateValidator } from '../src/core/validator.js';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('E2E SDD Workflow Lifecycle', () => {
  const testDir = path.join(process.cwd(), '.tmp-e2e-sdd');

  beforeEach(() => {
    if (fs.existsSync(testDir)) fs.rmSync(testDir, { recursive: true, force: true });
  });

  afterEach(() => {
    if (fs.existsSync(testDir)) fs.rmSync(testDir, { recursive: true, force: true });
  });

  it('should complete a full feature lifecycle 01_HLD through 08_HANDOFF', () => {
    const storage = new StorageManager(testDir);
    const sm = new StateMachine();
    const validator = new QualityGateValidator();

    // 1. Init
    storage.init('E2E Test Project');
    expect(storage.isInitialized()).toBe(true);

    // 2. Create feature
    storage.createFeature('user-auth', 'User Authentication System');
    let state = storage.loadState();
    expect(state.activeFeature).toBe('user-auth');
    expect(state.stage).toBe('01_HLD');

    // 3. Advance through stages
    const stages = ['02_LLD', '03_SPEC', '04_TASKS', '05_CODING', '06_REVIEW', '07_VERIFY', '08_HANDOFF'] as const;

    for (const target of stages) {
      const files = storage.getFeatureFiles(state.activeFeature!);
      const gate = validator.validateStageGate(state.stage, files);
      expect(gate.passed).toBe(true);

      state = sm.transition(state, target);
      storage.saveState(state);
      expect(state.stage).toBe(target);
    }

    expect(state.stage).toBe('08_HANDOFF');
  });
});
```

- [ ] **Step 2: Run all tests and build**

Run: `npm test; npm run build`
Expected: 100% tests passing, clean build with 0 TypeScript errors.

- [ ] **Step 3: Commit**

```bash
git add tests/e2e-workflow.test.ts
git commit -m "test: add end-to-end integration test verifying full SDD lifecycle"
```
