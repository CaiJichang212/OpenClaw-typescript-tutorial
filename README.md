# TypeScript 2小时入门教程（Python 开发者向）

本教程面向有 Python 经验、但 TypeScript 零基础的学习者。你会通过一个贯穿全程的任务管理 CLI 项目，在 2 小时内完成从语法迁移到完整功能实现。

## 学习目标

- 理解 TypeScript 的核心类型系统，并能把 Python 代码迁移为 TS 写法。
- 掌握函数、接口、类、模块的基础用法和最佳实践。
- 完成一个可运行的 Task CLI，具备新增、查询、完成、删除、统计能力。
- 建立“动态类型思维”到“静态类型思维”的迁移路径。

## 预期成果

完成后你将获得：

- 一套 Python/TypeScript 对照示例（可直接运行）。
- 一个完整的 TypeScript 项目：`projects/task-cli`。
- 一套可复用的工程骨架：`models` / `services` / `views` / `repositories`。

## 2小时学习安排

- 0-15 分钟：环境配置 + 心智迁移
- 15-55 分钟：语法与类型系统
- 55-90 分钟：函数、接口、类、模块
- 90-120 分钟：项目实战 + 验收

## 教程目录

1. [00-setup.md](./00-setup.md) 环境配置与运行方式
2. [01-syntax-and-types.md](./01-syntax-and-types.md) 基础语法与类型系统
3. [02-functions-interfaces-classes.md](./02-functions-interfaces-classes.md) 函数、接口、类
4. [03-modules-and-project-architecture.md](./03-modules-and-project-architecture.md) 模块化与工程分层
5. [04-build-task-cli.md](./04-build-task-cli.md) 主线项目实战
6. [05-checkpoints-and-faq.md](./05-checkpoints-and-faq.md) 阶段检验与常见问题

## 运行和检验方法

- Python 对照示例：
  `python3 tutorial/typescript-tutorial/examples/python/<path>.py`
- TypeScript 对照示例：
  `pnpm tsx tutorial/typescript-tutorial/examples/ts/<path>.ts`
- 最终项目：
  `cd tutorial/typescript-tutorial/projects/task-cli && pnpm install && pnpm start -- list`

## 成果验收标准

- 能解释并改写至少 3 组 Python -> TypeScript 类型示例。
- 能用接口替代“无类型对象”并通过 TypeScript 校验。
- Task CLI 三大模块（Task/Storage/Report）联调通过，命令可完整跑通。
