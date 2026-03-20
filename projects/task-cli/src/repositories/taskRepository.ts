import type { Task } from "../models/task.ts";

export interface TaskRepository {
  list(): Task[];
  save(tasks: Task[]): void;
}
