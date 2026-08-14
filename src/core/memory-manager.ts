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
