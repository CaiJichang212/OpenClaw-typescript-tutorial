# 03. 模块化与工程分层

本章目标：理解 TypeScript 项目结构，避免“单文件越写越大”。

## 知识点 1：模块导入导出

### Python 语法

```python
from services import TaskService
```

### TypeScript 对应语法

```ts
import { TaskService } from "./services.js";
```

### 关键区别解析

- 两者都支持模块拆分。
- TS 工程通常配合 `tsconfig.json` 与严格模式共同管理边界。

## 推荐分层

- `models`: 类型定义与实体结构
- `repositories`: 数据存取（文件、数据库、API）
- `services`: 业务逻辑
- `views`: 命令行展示/交互输出
- `utils`: 参数解析、通用工具

## 为什么这样分层

- 更易测：业务逻辑可以脱离输入输出单独验证。
- 更易改：未来替换存储方式时，只影响 `repositories`。
- 更易读：新同学能快速定位代码职责。

## 可运行模块示例

- Python 入口：`examples/python/03-modules/app.py`
- TypeScript 入口：`examples/ts/03-modules/app.ts`

运行命令：

```bash
python3 examples/python/03-modules/app.py
pnpm tsx examples/ts/03-modules/app.ts
```

## 小练习

1. 把“统计已完成任务数”逻辑从 `app` 挪到 `services`。
2. 在 `models` 里新增 `TaskPriority`，并让 `service` 使用它。

## 参考答案（思路）

- `app` 只保留“调用服务 + 打印结果”。
- `services` 提供 `countDone(tasks)`。
- `models` 提供类型定义，其他模块只依赖类型，不重复声明。
