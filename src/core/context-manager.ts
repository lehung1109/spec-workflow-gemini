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
    const adrSnippet =
      adrList.length > 0
        ? adrList.map((a) => `- **${a.id}**: ${a.title} (${a.decision})`).join('\n')
        : 'None';

    const invariants = this.memory.getInvariants();
    const invSnippet =
      invariants.length > 0
        ? invariants.map((i) => `- ${i}`).join('\n')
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
