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
    expect(resumePrompt).toContain('05_CODING');
    expect(resumePrompt).toContain('TASK-02');
    expect(resumePrompt).toContain('ADR-001');
  });
});
