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
