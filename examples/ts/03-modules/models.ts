export type TaskStatus = "todo" | "done";            // 导出任务状态类型

export interface Task {                              // 导出任务接口
  id: string;
  title: string;
  status: TaskStatus;
}
