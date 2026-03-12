function add(a: number, b: number): number {         // 函数签名：参数和返回值类型
  return a + b;
}

interface Task {                                      // 接口定义任务结构
  id: string;
  title: string;
  done: boolean;
}

class TaskService {                                   // 类：任务服务
  private tasks: Task[] = [];                         // 私有属性：任务列表

  public create(title: string): Task {                // 公共方法：创建任务
    const task: Task = {
      id: String(this.tasks.length + 1),
      title,
      done: false,
    };
    this.tasks.push(task);
    return task;
  }

  public findById(taskId: string): Task | undefined { // 公共方法：根据 id 查找任务
    return this.tasks.find((task) => task.id === taskId);  // 箭头函数：(task) => task.id === taskId，查找 id 匹配的任务
  }

  public getAll(): Task[] {                           // 公共方法：获取所有任务
    return this.tasks;
  }
}

function first<T>(items: T[]): T {                    // 泛型函数：返回数组第一个元素
  return items[0];
}

const service = new TaskService();
service.create("learn typescript");
service.create("build task cli");

console.log("add(3, 5) =", add(3, 5));
console.log("first titles =", first(service.getAll().map((task) => task.title)));
console.log("findById('1') =", service.findById("1"));
