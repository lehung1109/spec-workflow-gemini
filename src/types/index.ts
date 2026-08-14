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
