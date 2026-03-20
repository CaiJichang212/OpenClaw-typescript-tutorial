import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Task } from "../models/task.ts";
import type { TaskRepository } from "./taskRepository.ts";

export class FileTaskRepository implements TaskRepository {
  public constructor(private readonly filePath: string) {}

  public list(): Task[] {
    this.ensureFile();
    const raw = readFileSync(this.filePath, "utf8");
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(this.isTask);
    } catch {
      return [];
    }
  }

  public save(tasks: Task[]): void {
    this.ensureParentDir();
    const payload = JSON.stringify(tasks, null, 2);
    writeFileSync(this.filePath, payload, "utf8");
  }

  private ensureFile(): void {
    this.ensureParentDir();
    if (!existsSync(this.filePath)) {
      writeFileSync(this.filePath, "[]\n", "utf8");
    }
  }

  private ensureParentDir(): void {
    const parent = path.dirname(this.filePath);
    if (!existsSync(parent)) {
      throw new Error(`Data directory does not exist: ${parent}`);
    }
  }

  private isTask(value: unknown): value is Task {
    if (!value || typeof value !== "object") {
      return false;
    }
    const obj = value as Record<string, unknown>;
    const statusValues = new Set(["todo", "in_progress", "done"]);
    const priorityValues = new Set(["low", "medium", "high"]);

    return (
      typeof obj.id === "string" &&
      typeof obj.title === "string" &&
      typeof obj.createdAt === "string" &&
      typeof obj.status === "string" &&
      statusValues.has(obj.status) &&
      typeof obj.priority === "string" &&
      priorityValues.has(obj.priority) &&
      (obj.dueDate === undefined || typeof obj.dueDate === "string")
    );
  }
}
