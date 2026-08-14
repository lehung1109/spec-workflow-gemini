import * as fs from 'node:fs';
import * as path from 'node:path';
import { SDDConfig, SDDState, TaskItem } from '../types/index.js';
import { TemplateEngine } from './template-engine.js';

export class StorageManager {
  private baseDir: string;
  private sddDir: string;
  private templateEngine: TemplateEngine;

  constructor(baseDir = process.cwd()) {
    this.baseDir = baseDir;
    this.sddDir = path.join(baseDir, '.sdd');
    this.templateEngine = new TemplateEngine();
  }

  public isInitialized(): boolean {
    return fs.existsSync(this.sddDir) && fs.existsSync(path.join(this.sddDir, 'state.json'));
  }

  public init(projectName: string): void {
    if (!fs.existsSync(this.sddDir)) {
      fs.mkdirSync(this.sddDir, { recursive: true });
    }

    const subdirs = ['features', 'memory', 'templates'];
    for (const d of subdirs) {
      const p = path.join(this.sddDir, d);
      if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
    }

    const config: SDDConfig = {
      projectName,
      version: '1.0.0',
      testRunner: 'npm test',
      linter: 'npm run lint',
      enforceTDD: true,
      enforceEvidence: true,
    };

    const state: SDDState = {
      version: '1.0.0',
      activeFeature: null,
      stage: '01_HLD',
      currentTaskId: null,
      completedTasks: [],
      lastUpdated: new Date().toISOString(),
    };

    fs.writeFileSync(path.join(this.sddDir, 'config.json'), JSON.stringify(config, null, 2));
    fs.writeFileSync(path.join(this.sddDir, 'state.json'), JSON.stringify(state, null, 2));
    fs.writeFileSync(path.join(this.sddDir, 'memory', 'decisions.md'), '# Architecture Decision Records (ADRs)\n\n');
    fs.writeFileSync(path.join(this.sddDir, 'memory', 'invariants.md'), '# System Invariants\n\n');
    fs.writeFileSync(path.join(this.sddDir, 'memory', 'patterns.md'), '# Project Patterns & Conventions\n\n');
  }

  public loadState(): SDDState {
    const raw = fs.readFileSync(path.join(this.sddDir, 'state.json'), 'utf-8');
    return JSON.parse(raw);
  }

  public saveState(state: SDDState): void {
    fs.writeFileSync(path.join(this.sddDir, 'state.json'), JSON.stringify(state, null, 2));
  }

  public createFeature(featureId: string, featureTitle: string): void {
    const featDir = path.join(this.sddDir, 'features', featureId);
    if (!fs.existsSync(featDir)) {
      fs.mkdirSync(featDir, { recursive: true });
    }

    const date = new Date().toISOString().split('T')[0];
    const data = { featureId, featureTitle, date, stage: '01_HLD', summary: '', nextSteps: '' };

    fs.writeFileSync(path.join(featDir, '01-hld.md'), this.templateEngine.render('hld', data));
    fs.writeFileSync(path.join(featDir, '02-lld.md'), this.templateEngine.render('lld', data));
    fs.writeFileSync(path.join(featDir, '03-implementation-spec.md'), this.templateEngine.render('spec', data));
    fs.writeFileSync(path.join(featDir, '04-tasks.json'), this.templateEngine.render('tasks-json', data));
    fs.writeFileSync(path.join(featDir, '05-reviews.md'), this.templateEngine.render('review', data));
    fs.writeFileSync(path.join(featDir, '06-verification.md'), this.templateEngine.render('verification', data));
    fs.writeFileSync(path.join(featDir, '07-handoff.md'), this.templateEngine.render('handoff', data));

    const state = this.loadState();
    state.activeFeature = featureId;
    state.stage = '01_HLD';
    state.currentTaskId = null;
    state.completedTasks = [];
    state.lastUpdated = new Date().toISOString();
    this.saveState(state);
  }

  public getFeatureFiles(featureId: string): string[] {
    const featDir = path.join(this.sddDir, 'features', featureId);
    if (!fs.existsSync(featDir)) return [];
    return fs.readdirSync(featDir);
  }

  public loadTasks(featureId: string): TaskItem[] {
    const taskPath = path.join(this.sddDir, 'features', featureId, '04-tasks.json');
    if (!fs.existsSync(taskPath)) return [];
    const content = JSON.parse(fs.readFileSync(taskPath, 'utf-8'));
    return content.tasks || [];
  }

  public saveTasks(featureId: string, tasks: TaskItem[]): void {
    const taskPath = path.join(this.sddDir, 'features', featureId, '04-tasks.json');
    fs.writeFileSync(taskPath, JSON.stringify({ featureId, tasks }, null, 2));
  }
}
