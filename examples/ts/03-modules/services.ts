import type { Task } from "./models.ts";             // 导入 Task 类型（仅类型，不生成代码）

export class TaskService {                           // 导出任务服务类
  private tasks: Task[] = [];                        // 私有属性：任务列表

  public create(title: string): Task {               // 公共方法：创建任务
    const task: Task = {
      id: String(this.tasks.length + 1),
      title,
      status: "todo",
    };
    this.tasks.push(task);
    return task;
  }

  public list(): Task[] {                            // 公共方法：列出所有任务
    return this.tasks;
  }

  public countDone(): number {                       // 公共方法：统计已完成任务数
    return this.tasks.filter((task) => task.status === "done").length;
  }
}
