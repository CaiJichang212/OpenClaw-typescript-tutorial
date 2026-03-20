import path from "node:path";
import { fileURLToPath } from "node:url";
import { FileTaskRepository } from "./repositories/fileTaskRepository.ts";
import { ReportService } from "./services/reportService.ts";
import { TaskService } from "./services/taskService.ts";
import { parseArgs, parsePriority, parseStatus } from "./utils/args.ts";
import { TaskView } from "./views/taskView.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataFile = path.resolve(__dirname, "../data/tasks.json");

const repository = new FileTaskRepository(dataFile);
const taskService = new TaskService(repository);
const reportService = new ReportService(repository);
const view = new TaskView();

function main(): void {
  const { command, options } = parseArgs(process.argv.slice(2));

  if (!command) {
    view.printHelp();
    return;
  }

  try {
    switch (command) {
      case "add": {
        const title = options.title?.trim();
        if (!title) {
          throw new Error("Missing --title.");
        }
        const priority = parsePriority(options.priority) ?? "medium";
        const createInput = {
          title,
          priority,
          ...(options.due ? { dueDate: options.due } : {}),
        };
        const task = taskService.create(createInput);
        view.printCreated(task);
        return;
      }
      case "list": {
        const status = parseStatus(options.status);
        const priority = parsePriority(options.priority);
        const filters = {
          ...(status ? { status } : {}),
          ...(priority ? { priority } : {}),
        };
        const tasks = taskService.list(filters);
        view.printTasks(tasks);
        return;
      }
      case "done": {
        const id = options.id?.trim();
        if (!id) {
          throw new Error("Missing --id.");
        }
        const task = taskService.markDone(id);
        view.printDone(task);
        return;
      }
      case "remove": {
        const id = options.id?.trim();
        if (!id) {
          throw new Error("Missing --id.");
        }
        taskService.remove(id);
        view.printRemoved(id);
        return;
      }
      case "report": {
        const report = reportService.buildSummary();
        view.printReport(report);
        return;
      }
      default: {
        view.printHelp();
      }
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`Error: ${message}`);
    process.exitCode = 1;
  }
}

main();
