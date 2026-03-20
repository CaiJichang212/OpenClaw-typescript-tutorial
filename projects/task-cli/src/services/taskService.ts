import { randomUUID } from "node:crypto";
import type { Task, TaskPriority, TaskStatus } from "../models/task.ts";
import type { TaskRepository } from "../repositories/taskRepository.ts";

interface ListFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
}

interface CreateTaskInput {
  title: string;
  priority: TaskPriority;
  dueDate?: string;
}

export class TaskService {
  public constructor(private readonly repository: TaskRepository) {}

  public create(input: CreateTaskInput): Task {
    const tasks = this.repository.list();
    const task: Task = {
      id: randomUUID(),
      title: input.title.trim(),
      status: "todo",
      priority: input.priority,
      createdAt: new Date().toISOString(),
      ...(input.dueDate ? { dueDate: input.dueDate } : {}),
    };
    tasks.push(task);
    this.repository.save(tasks);
    return task;
  }

  public list(filters: ListFilters = {}): Task[] {
    return this.repository.list().filter((task) => {
      const statusMatch = filters.status ? task.status === filters.status : true;
      const priorityMatch = filters.priority ? task.priority === filters.priority : true;
      return statusMatch && priorityMatch;
    });
  }

  public markDone(id: string): Task {
    const tasks = this.repository.list();
    const target = tasks.find((task) => task.id === id);
    if (!target) {
      throw new Error(`Task not found: ${id}`);
    }
    target.status = "done";
    this.repository.save(tasks);
    return target;
  }

  public remove(id: string): void {
    const tasks = this.repository.list();
    const nextTasks = tasks.filter((task) => task.id !== id);
    if (nextTasks.length === tasks.length) {
      throw new Error(`Task not found: ${id}`);
    }
    this.repository.save(nextTasks);
  }
}
