import type { Command, TaskPriority, TaskStatus } from "../models/task.ts";

export interface ParsedArgs {
  command?: Command;
  options: Record<string, string>;
}

export function parseArgs(argv: string[]): ParsedArgs {
  const [commandCandidate, ...rest] = argv;
  const command = isCommand(commandCandidate) ? commandCandidate : undefined;
  const options: Record<string, string> = {};

  for (let i = 0; i < rest.length; i += 1) {
    const current = rest[i];
    if (!current) {
      continue;
    }
    if (!current.startsWith("--")) {
      continue;
    }
    const key = current.slice(2);
    const value = rest[i + 1];
    if (!value || value.startsWith("--")) {
      continue;
    }
    options[key] = value;
    i += 1;
  }

  if (command) {
    return { command, options };
  }
  return { options };
}

export function parsePriority(value: string | undefined): TaskPriority | undefined {
  if (!value) {
    return undefined;
  }
  const priorities: TaskPriority[] = ["low", "medium", "high"];
  return priorities.includes(value as TaskPriority) ? (value as TaskPriority) : undefined;
}

export function parseStatus(value: string | undefined): TaskStatus | undefined {
  if (!value) {
    return undefined;
  }
  const statuses: TaskStatus[] = ["todo", "in_progress", "done"];
  return statuses.includes(value as TaskStatus) ? (value as TaskStatus) : undefined;
}

function isCommand(value: string | undefined): value is Command {
  if (!value) {
    return false;
  }
  const commands: Command[] = ["add", "list", "done", "remove", "report"];
  return commands.includes(value as Command);
}
