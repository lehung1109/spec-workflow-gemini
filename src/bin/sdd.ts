#!/usr/bin/env node
import { Command } from 'commander';
import pc from 'picocolors';
import { StorageManager } from '../core/storage.js';
import { StateMachine } from '../core/state-machine.js';
import { QualityGateValidator } from '../core/validator.js';
import { MemoryManager } from '../core/memory-manager.js';
import { ContextManager } from '../core/context-manager.js';
import { TaskManager } from '../core/task-manager.js';
import { isValidStage, SDDStage } from '../types/index.js';

const program = new Command();
const storage = new StorageManager();
const sm = new StateMachine();
const validator = new QualityGateValidator();

program
  .name('sdd')
  .description('AI Spec-Driven Development (SDD) Workflow Engine')
  .version('1.0.0');

program
  .command('init')
  .description('Initialize SDD workflow directory structure and templates')
  .option('-n, --name <name>', 'Project name', 'My Project')
  .action((opts) => {
    storage.init(opts.name);
    console.log(pc.green(`✔ Initialized SDD Workflow for "${opts.name}" in .sdd/`));
  });

program
  .command('feature')
  .description('Manage features')
  .argument('<action>', 'new | list | select')
  .argument('[id]', 'Feature ID')
  .argument('[title]', 'Feature Title')
  .action((action, id, title) => {
    if (!storage.isInitialized()) {
      console.log(pc.red('✖ SDD not initialized. Run `sdd init` first.'));
      return;
    }

    if (action === 'new') {
      if (!id || !title) {
        console.log(pc.red('✖ Please specify feature ID and title: `sdd feature new <id> "<title>"`'));
        return;
      }
      storage.createFeature(id, title);
      console.log(pc.green(`✔ Created feature "${title}" (${id}) and set to active.`));
    } else if (action === 'select') {
      if (!id) {
        console.log(pc.red('✖ Please specify feature ID to select.'));
        return;
      }
      const state = storage.loadState();
      state.activeFeature = id;
      storage.saveState(state);
      console.log(pc.green(`✔ Active feature set to "${id}".`));
    }
  });

program
  .command('stage')
  .description('Inspect or transition stages')
  .argument('<action>', 'status | next | set')
  .argument('[target]', 'Target stage (for set)')
  .action((action, target) => {
    if (!storage.isInitialized()) {
      console.log(pc.red('✖ SDD not initialized.'));
      return;
    }

    const state = storage.loadState();
    if (!state.activeFeature) {
      console.log(pc.yellow('⚠ No active feature selected. Use `sdd feature new` or `sdd feature select`.'));
      return;
    }

    if (action === 'status') {
      console.log(pc.cyan(`\nFeature: ${state.activeFeature}`));
      console.log(pc.bold(`Current Stage: ${state.stage}`));
      const next = sm.getNextStage(state.stage);
      console.log(`Next Stage: ${next || 'DONE'}\n`);
    } else if (action === 'next') {
      const next = sm.getNextStage(state.stage);
      if (!next) {
        console.log(pc.green('✔ All stages completed! Feature is finished.'));
        return;
      }

      const files = storage.getFeatureFiles(state.activeFeature);
      const gate = validator.validateStageGate(state.stage, files);
      if (!gate.passed) {
        console.log(pc.red(`✖ Cannot advance stage. Quality Gate Failed:`));
        gate.reasons.forEach((r) => console.log(pc.red(`  - ${r}`)));
        return;
      }

      state.stage = next;
      state.lastUpdated = new Date().toISOString();
      storage.saveState(state);
      console.log(pc.green(`✔ Advanced to stage: ${next}`));
    } else if (action === 'set' && target) {
      if (!isValidStage(target)) {
        console.log(pc.red(`✖ Invalid stage '${target}'.`));
        return;
      }
      state.stage = target as SDDStage;
      state.lastUpdated = new Date().toISOString();
      storage.saveState(state);
      console.log(pc.green(`✔ Stage set to: ${target}`));
    }
  });

program
  .command('task')
  .description('Manage feature tasks')
  .argument('<action>', 'list | start | complete | next')
  .argument('[id]', 'Task ID')
  .argument('[notes]', 'Completion notes')
  .action((action, id, notes) => {
    if (!storage.isInitialized()) {
      console.log(pc.red('✖ SDD not initialized.'));
      return;
    }

    const state = storage.loadState();
    if (!state.activeFeature) {
      console.log(pc.yellow('⚠ No active feature selected.'));
      return;
    }

    const tasks = storage.loadTasks(state.activeFeature);
    const tm = new TaskManager();
    tm.loadTasks(tasks);

    if (action === 'list') {
      console.log(tm.toMarkdown());
    } else if (action === 'start' && id) {
      const task = tm.startTask(id);
      storage.saveTasks(state.activeFeature, tm.getAllTasks());
      state.currentTaskId = id;
      storage.saveState(state);
      console.log(pc.green(`✔ Task ${id} started: "${task.title}"`));
    } else if (action === 'complete' && id) {
      const task = tm.completeTask(id, notes);
      storage.saveTasks(state.activeFeature, tm.getAllTasks());
      if (!state.completedTasks.includes(id)) {
        state.completedTasks.push(id);
      }
      if (state.currentTaskId === id) {
        state.currentTaskId = null;
      }
      storage.saveState(state);
      console.log(pc.green(`✔ Task ${id} completed: "${task.title}"`));
    } else if (action === 'next') {
      const next = tm.getNextExecutableTask();
      if (next) {
        console.log(pc.cyan(`Next executable task: ${next.id} - ${next.title}`));
      } else {
        console.log(pc.green('No pending tasks ready to run.'));
      }
    }
  });

program
  .command('resume')
  .description('Generate continuing context prompt for AI Agent')
  .action(() => {
    if (!storage.isInitialized()) {
      console.log(pc.red('✖ SDD not initialized.'));
      return;
    }

    const state = storage.loadState();
    const memory = new MemoryManager();
    const ctx = new ContextManager(memory);

    const prompt = ctx.generateResumePrompt({
      state,
      featureTitle: state.activeFeature || 'Unnamed Feature',
    });

    console.log(prompt);
  });

program.parse(process.argv);
