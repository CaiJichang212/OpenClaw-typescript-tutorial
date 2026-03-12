type TaskStatus = "todo" | "in_progress" | "done";  // 任务状态联合类型
type TaskPriority = "low" | "medium" | "high";      // 任务优先级联合类型

const name: string = "Alice";                        // 字符串类型
const age: number = 28;                              // 数字类型
const isActive: boolean = true;                      // 布尔类型

const tags: string[] = ["study", "typescript"];      // 字符串数组
const user: { id: number; name: string } = { id: 1, name: "Alice" };  // 对象类型

const status: TaskStatus = "todo";                   // 使用联合类型
const priority: TaskPriority = "high";               // 使用联合类型
let dueDate: string | undefined;                     // 可选字符串类型
dueDate = "2026-03-12";

console.log("TypeScript basics");
console.log({ name, age, isActive, tags, user, status, priority, dueDate });
