import { TaskItem, TaskStatus } from '../types/index.js';

export class TaskManager {
  private tasks: Map<string, TaskItem> = new Map();

  public loadTasks(taskList: TaskItem[]): void {
    this.tasks.clear();
    for (const t of taskList) {
      this.tasks.set(t.id, { ...t });
    }
  }

  public getAllTasks(): TaskItem[] {
    return Array.from(this.tasks.values());
  }

  public getTask(id: string): TaskItem | undefined {
    return this.tasks.get(id);
  }

  public addTask(task: TaskItem): void {
    if (this.tasks.has(task.id)) {
      throw new Error(`Task with id '${task.id}' already exists.`);
    }
    this.tasks.set(task.id, task);
  }

  public startTask(id: string): TaskItem {
    const task = this.tasks.get(id);
    if (!task) {
      throw new Error(`Task '${id}' not found.`);
    }

    // Check if dependencies are completed
    const uncompletedDeps = task.dependencies.filter(depId => {
      const dep = this.tasks.get(depId);
      return !dep || dep.status !== 'completed';
    });

    if (uncompletedDeps.length > 0) {
      throw new Error(`Cannot start task '${id}': unmet dependencies [${uncompletedDeps.join(', ')}].`);
    }

    task.status = 'in_progress';
    return task;
  }

  public completeTask(id: string, notes?: string): TaskItem {
    const task = this.tasks.get(id);
    if (!task) {
      throw new Error(`Task '${id}' not found.`);
    }

    task.status = 'completed';
    if (notes) {
      task.notes = notes;
    }
    return task;
  }

  public getNextExecutableTask(): TaskItem | null {
    for (const task of this.tasks.values()) {
      if (task.status === 'in_progress') {
        return task;
      }
    }

    for (const task of this.tasks.values()) {
      if (task.status === 'pending') {
        const canRun = task.dependencies.every(depId => {
          const dep = this.tasks.get(depId);
          return dep && dep.status === 'completed';
        });
        if (canRun) {
          return task;
        }
      }
    }
    return null;
  }

  public toMarkdown(): string {
    const list = this.getAllTasks();
    let md = '# Feature Tasks List\n\n';
    for (const t of list) {
      const mark = t.status === 'completed' ? '[x]' : '[ ]';
      md += `- ${mark} **${t.id}: ${t.title}** (Status: ${t.status})\n`;
      md += `  - Description: ${t.description}\n`;
      md += `  - Target Files: ${t.targetFiles.join(', ') || 'N/A'}\n`;
      md += `  - Dependencies: ${t.dependencies.join(', ') || 'None'}\n`;
      if (t.notes) md += `  - Notes: ${t.notes}\n`;
      md += '\n';
    }
    return md;
  }
}
