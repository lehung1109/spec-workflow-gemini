import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { StorageManager } from '../src/core/storage.js';
import { StateMachine } from '../src/core/state-machine.js';
import { QualityGateValidator } from '../src/core/validator.js';
import { MemoryManager } from '../src/core/memory-manager.js';
import { ContextManager } from '../src/core/context-manager.js';
import { TaskManager } from '../src/core/task-manager.js';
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
    const memory = new MemoryManager();
    const ctx = new ContextManager(memory);
    const tm = new TaskManager();

    // 1. Init
    storage.init('E2E Test Project');
    expect(storage.isInitialized()).toBe(true);

    // 2. Create feature
    storage.createFeature('user-auth', 'User Authentication System');
    let state = storage.loadState();
    expect(state.activeFeature).toBe('user-auth');
    expect(state.stage).toBe('01_HLD');

    // 3. Add ADR & Invariant
    memory.addADR({
      id: 'ADR-001',
      title: 'Use Argon2 for Password Hashing',
      date: '2026-08-14',
      status: 'ACCEPTED',
      context: 'Secure password storage is essential',
      decision: 'Selected argon2id with standard parameters',
      consequences: 'Requires native crypto or argon2 library',
    });
    memory.addInvariant('Passwords must never be stored in plain text.');

    // 4. Advance through stages
    const stages = [
      '02_LLD',
      '03_SPEC',
      '04_TASKS',
      '05_CODING',
      '06_REVIEW',
      '07_VERIFY',
      '08_HANDOFF',
    ] as const;

    for (const target of stages) {
      const files = storage.getFeatureFiles(state.activeFeature!);
      const gate = validator.validateStageGate(state.stage, files);
      expect(gate.passed).toBe(true);

      state = sm.transition(state, target);
      storage.saveState(state);
      expect(state.stage).toBe(target);
    }

    expect(state.stage).toBe('08_HANDOFF');

    // 5. Test Resume Prompt Generation
    const resumePrompt = ctx.generateResumePrompt({
      state,
      featureTitle: 'User Authentication System',
      handoffSummary: 'Full authentication pipeline completed and verified.',
    });

    expect(resumePrompt).toContain('# SDD RESUME CONTEXT: User Authentication System');
    expect(resumePrompt).toContain('08_HANDOFF');
    expect(resumePrompt).toContain('ADR-001');
    expect(resumePrompt).toContain('Passwords must never be stored in plain text.');
  });
});
