import { describe, it, expect } from 'vitest';
import { TaskManager } from '../src/core/task-manager.js';
import { TaskItem } from '../src/types/index.js';

describe('TaskManager', () => {
  it('should manage task lifecycle and resolve dependencies', () => {
    const tm = new TaskManager();
    const tasks: TaskItem[] = [
      {
        id: 'TASK-01',
        title: 'Init DB Schema',
        description: 'Create DB tables',
        status: 'pending',
        targetFiles: ['src/db.ts'],
        testFiles: ['tests/db.test.ts'],
        dependencies: [],
      },
      {
        id: 'TASK-02',
        title: 'Auth Repository',
        description: 'Implement auth queries',
        status: 'pending',
        targetFiles: ['src/auth.ts'],
        testFiles: ['tests/auth.test.ts'],
        dependencies: ['TASK-01'],
      },
    ];

    tm.loadTasks(tasks);

    // TASK-01 should be executable, TASK-02 blocked by TASK-01
    expect(tm.getNextExecutableTask()?.id).toBe('TASK-01');

    tm.startTask('TASK-01');
    expect(tm.getTask('TASK-01')?.status).toBe('in_progress');

    tm.completeTask('TASK-01', 'Schema created and tested');
    expect(tm.getTask('TASK-01')?.status).toBe('completed');

    // Now TASK-02 should be unblocked and executable
    expect(tm.getNextExecutableTask()?.id).toBe('TASK-02');
  });

  it('should prevent starting a task with unmet dependencies', () => {
    const tm = new TaskManager();
    const tasks: TaskItem[] = [
      {
        id: 'TASK-01',
        title: 'Base Task',
        description: 'Base',
        status: 'pending',
        targetFiles: [],
        testFiles: [],
        dependencies: [],
      },
      {
        id: 'TASK-02',
        title: 'Dependent Task',
        description: 'Dependent',
        status: 'pending',
        targetFiles: [],
        testFiles: [],
        dependencies: ['TASK-01'],
      },
    ];

    tm.loadTasks(tasks);
    expect(() => tm.startTask('TASK-02')).toThrow(/unmet dependencies/);
  });
});
