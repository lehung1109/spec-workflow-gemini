import { describe, it, expect } from 'vitest';
import { TemplateEngine } from '../src/core/template-engine.js';

describe('TemplateEngine', () => {
  it('should render HLD template with variable substitutions', () => {
    const engine = new TemplateEngine();
    const result = engine.render('hld', {
      featureId: 'auth-jwt',
      featureTitle: 'JWT Authentication Flow',
      date: '2026-08-14',
    });
    expect(result).toContain('# High-Level Design (HLD): JWT Authentication Flow');
    expect(result).toContain('**Feature ID:** auth-jwt');
  });

  it('should render default tasks json template', () => {
    const engine = new TemplateEngine();
    const result = engine.render('tasks-json', {
      featureId: 'auth-jwt',
    });
    const parsed = JSON.parse(result);
    expect(Array.isArray(parsed.tasks)).toBe(true);
    expect(parsed.featureId).toBe('auth-jwt');
  });
});
