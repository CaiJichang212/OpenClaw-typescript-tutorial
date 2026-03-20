import type { Task } from "../models/task.ts";
import type { TaskReport } from "../services/reportService.ts";

export class TaskView {
  public printTasks(tasks: Task[]): void {
    if (tasks.length === 0) {
      console.log("No tasks found.");
      return;
    }

    console.log("ID                                   | Status      | Priority | Title");
    console.log("-------------------------------------+-------------+----------+----------------");
    for (const task of tasks) {
      console.log(
        `${task.id.padEnd(36)} | ${task.status.padEnd(11)} | ${task.priority.padEnd(8)} | ${task.title}`,
      );
    }
  }

  public printCreated(task: Task): void {
    console.log(`Created task: ${task.id}`);
    console.log(`title=${task.title}, priority=${task.priority}, status=${task.status}`);
  }

  public printDone(task: Task): void {
    console.log(`Task marked as done: ${task.id} (${task.title})`);
  }

  public printRemoved(id: string): void {
    console.log(`Task removed: ${id}`);
  }

  public printReport(report: TaskReport): void {
    console.log(`Total tasks: ${report.total}`);
    console.log(
      `By status: todo=${report.byStatus.todo}, in_progress=${report.byStatus.in_progress}, done=${report.byStatus.done}`,
    );
    console.log(
      `By priority: low=${report.byPriority.low}, medium=${report.byPriority.medium}, high=${report.byPriority.high}`,
    );
  }

  public printHelp(): void {
    console.log("Task CLI usage:");
    console.log(`  add --title "title" [--priority low|medium|high] [--due YYYY-MM-DD]`);
    console.log("  list [--status todo|in_progress|done] [--priority low|medium|high]");
    console.log("  done --id <task-id>");
    console.log("  remove --id <task-id>");
    console.log("  report");
  }
}
