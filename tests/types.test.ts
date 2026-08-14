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
