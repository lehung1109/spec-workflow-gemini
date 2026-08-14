import { describe, it, expect } from 'vitest';
import { QualityGateValidator } from '../src/core/validator.js';

describe('QualityGateValidator', () => {
  it('should detect placeholder red flags in content', () => {
    const validator = new QualityGateValidator();
    const contentWithPlaceholders = 'Step 1: TBD\nStep 2: implement later';
    const result = validator.checkNoPlaceholders(contentWithPlaceholders);
    expect(result.valid).toBe(false);
    expect(result.foundPlaceholders.length).toBeGreaterThan(0);
  });

  it('should pass content without placeholders', () => {
    const validator = new QualityGateValidator();
    const cleanContent = 'Step 1: Write test in tests/auth.test.ts\nStep 2: Implement jwt signing';
    const result = validator.checkNoPlaceholders(cleanContent);
    expect(result.valid).toBe(true);
  });

  it('should validate stage artifacts existence', () => {
    const validator = new QualityGateValidator();
    const missingResult = validator.validateStageGate('01_HLD', ['other-file.md']);
    expect(missingResult.passed).toBe(false);
    expect(missingResult.missingArtifacts).toContain('01-hld.md');

    const passedResult = validator.validateStageGate('01_HLD', ['01-hld.md']);
    expect(passedResult.passed).toBe(true);
  });
});
