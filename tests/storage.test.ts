import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { StorageManager } from '../src/core/storage.js';
import * as fs from 'node:fs';
import * as path from 'node:path';

describe('StorageManager', () => {
  const testDir = path.join(process.cwd(), '.tmp-sdd-test');

  beforeEach(() => {
    if (fs.existsSync(testDir)) fs.rmSync(testDir, { recursive: true, force: true });
  });

  afterEach(() => {
    if (fs.existsSync(testDir)) fs.rmSync(testDir, { recursive: true, force: true });
  });

  it('should initialize .sdd structure and persist state', () => {
    const storage = new StorageManager(testDir);
    storage.init('Test Project');

    expect(storage.isInitialized()).toBe(true);
    const state = storage.loadState();
    expect(state.stage).toBe('01_HLD');
  });

  it('should create feature artifacts correctly', () => {
    const storage = new StorageManager(testDir);
    storage.init('Test Project');
    storage.createFeature('auth-jwt', 'JWT Authentication');

    const state = storage.loadState();
    expect(state.activeFeature).toBe('auth-jwt');

    const files = storage.getFeatureFiles('auth-jwt');
    expect(files).toContain('01-hld.md');
    expect(files).toContain('02-lld.md');
    expect(files).toContain('03-implementation-spec.md');
    expect(files).toContain('04-tasks.json');
    expect(files).toContain('05-reviews.md');
    expect(files).toContain('06-verification.md');
    expect(files).toContain('07-handoff.md');
  });
});
