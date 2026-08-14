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
        if (!existingFiles.some((f) => f.endsWith('01-hld.md'))) {
          missing.push('01-hld.md');
          reasons.push('High-Level Design artifact (01-hld.md) is missing.');
        }
        break;
      case '02_LLD':
        if (!existingFiles.some((f) => f.endsWith('02-lld.md'))) {
          missing.push('02-lld.md');
          reasons.push('Low-Level Design artifact (02-lld.md) is missing.');
        }
        break;
      case '03_SPEC':
        if (!existingFiles.some((f) => f.endsWith('03-implementation-spec.md'))) {
          missing.push('03-implementation-spec.md');
          reasons.push('Implementation Spec artifact (03-implementation-spec.md) is missing.');
        }
        break;
      case '04_TASKS':
        if (!existingFiles.some((f) => f.endsWith('04-tasks.json') || f.endsWith('04-tasks.md'))) {
          missing.push('04-tasks.json/md');
          reasons.push('Task breakdown artifact (04-tasks.json/md) is missing.');
        }
        break;
      case '06_REVIEW':
        if (!existingFiles.some((f) => f.endsWith('05-reviews.md'))) {
          missing.push('05-reviews.md');
          reasons.push('Review report artifact (05-reviews.md) is missing.');
        }
        break;
      case '07_VERIFY':
        if (!existingFiles.some((f) => f.endsWith('06-verification.md'))) {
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
