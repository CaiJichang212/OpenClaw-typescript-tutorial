import type { Task, TaskPriority, TaskStatus } from "../models/task.ts";
import type { TaskRepository } from "../repositories/taskRepository.ts";

export interface TaskReport {
  total: number;
  byStatus: Record<TaskStatus, number>;
  byPriority: Record<TaskPriority, number>;
}

export class ReportService {
  public constructor(private readonly repository: TaskRepository) {}

  public buildSummary(): TaskReport {
    const tasks = this.repository.list();
    return {
      total: tasks.length,
      byStatus: this.countByStatus(tasks),
      byPriority: this.countByPriority(tasks),
    };
  }

  private countByStatus(tasks: Task[]): Record<TaskStatus, number> {
    const summary: Record<TaskStatus, number> = {
      todo: 0,
      in_progress: 0,
      done: 0,
    };
    for (const task of tasks) {
      summary[task.status] += 1;
    }
    return summary;
  }

  private countByPriority(tasks: Task[]): Record<TaskPriority, number> {
    const summary: Record<TaskPriority, number> = {
      low: 0,
      medium: 0,
      high: 0,
    };
    for (const task of tasks) {
      summary[task.priority] += 1;
    }
    return summary;
  }
}
