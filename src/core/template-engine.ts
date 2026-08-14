export class TemplateEngine {
  private templates: Map<string, string> = new Map();

  constructor() {
    this.registerDefaults();
  }

  private registerDefaults() {
    this.templates.set(
      'hld',
      `# High-Level Design (HLD): {{featureTitle}}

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
`
    );

    this.templates.set(
      'lld',
      `# Low-Level Design (LLD): {{featureTitle}}

**Feature ID:** {{featureId}}  
**Date:** {{date}}

---

## 1. Data Models & Schemas
- Type definitions, database schemas, JSON schemas.

## 2. API & Component Interfaces
- Function signatures, endpoints, request/response contracts.

## 3. State Machines & Error Handling
- State transitions, error codes, fallback mechanisms.
`
    );

    this.templates.set(
      'spec',
      `# Implementation Specification: {{featureTitle}}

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
`
    );

    this.templates.set(
      'tasks-json',
      JSON.stringify(
        {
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
            },
          ],
        },
        null,
        2
      )
    );

    this.templates.set(
      'review',
      `# Code Review & Spec Conformance: {{featureTitle}}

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
`
    );

    this.templates.set(
      'verification',
      `# Verification Evidence: {{featureTitle}}

**Feature ID:** {{featureId}}  
**Date:** {{date}}

---

## 1. Test Suite Execution Output
\`\`\`bash
# Real execution logs
\`\`\`

## 2. Verification Verdict
- Status: PASSED / FAILED
`
    );

    this.templates.set(
      'handoff',
      `# Handoff Summary: {{featureTitle}}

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
`
    );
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
