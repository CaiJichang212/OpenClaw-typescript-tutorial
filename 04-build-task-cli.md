# 04. 主线项目实战：Task CLI

本章目标：在 30 分钟内完成一个可运行的 TypeScript CLI 工具，包含 3 个核心模块。

## 项目功能

- `TaskModule`：新增/列表/完成/删除任务
- `StorageModule`：JSON 文件持久化
- `ReportModule`：状态与优先级统计

## 核心类型契约

```ts
type TaskStatus = "todo" | "in_progress" | "done";
type TaskPriority = "low" | "medium" | "high";

interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
  dueDate?: string;
}

interface TaskRepository {
  list(): Task[];
  save(tasks: Task[]): void;
}

type Command = "add" | "list" | "done" | "remove" | "report";
```

## 推荐实战步骤

1. 先实现 `models` 与 `repositories`（保证数据能读写）。
2. 再写 `TaskService` 与 `ReportService`（保证业务行为可复用）。
3. 最后写 `index.ts` 命令分发与 `views` 输出。

## 项目运行

```bash
cd tutorial/typescript-tutorial/projects/task-cli
pnpm install
pnpm start -- add --title "学习 TypeScript" --priority high
pnpm start -- list
pnpm start -- done --id <任务ID>
pnpm start -- report
```

## 验收清单

- `add` 后 `list` 可以看到新任务。
- `done` 后状态更新为 `done`。
- `remove` 后任务消失。
- `report` 输出状态统计和优先级统计。
- 无 `any`，`pnpm check` 通过。
