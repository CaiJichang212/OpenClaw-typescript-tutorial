import { TaskService } from "./services.ts";         // 导入 TaskService 类

const service = new TaskService();
service.create("read module docs");                   // 创建任务
service.create("split app into modules");             // 创建任务

console.log("TypeScript module demo");
console.log(`tasks=${service.list().length}, done=${service.countDone()}`);
