# 05. 阶段检验与 FAQ

## Checkpoint 1：类型系统迁移

你需要能够：

- 说清楚 `string[]` 与 `Array<string>` 的等价关系。
- 用联合类型约束状态字段（而不是任意字符串）。
- 解释为什么 TS 要显式处理 `undefined`。

检验命令：

```bash
python3 tutorial/typescript-tutorial/examples/python/01-basics/types.py
pnpm tsx tutorial/typescript-tutorial/examples/ts/01-basics/types.ts
```

## Checkpoint 2：接口与类

你需要能够：

- 使用 `interface` 描述对象结构。
- 在类中用 `private/public` 管理访问边界。
- 为公共函数标注返回类型。

检验命令：

```bash
python3 tutorial/typescript-tutorial/examples/python/02-functions-interfaces-classes/functions_classes.py
pnpm tsx tutorial/typescript-tutorial/examples/ts/02-functions-interfaces-classes/functions_interfaces_classes.ts
```

## Checkpoint 3：项目联调

你需要能够：

- 完整跑通 `add -> list -> done -> report -> remove`。
- 理解 `models/services/views/repositories` 各自职责。

检验命令：

```bash
cd tutorial/typescript-tutorial/projects/task-cli
pnpm install
pnpm check
pnpm start -- add --title "完成教程项目" --priority medium
pnpm start -- list
pnpm start -- report
```

## 常见问题 FAQ

### Q1: `Cannot find module` 或 import 报错

- 确认路径拼写和文件扩展名是否正确。
- 确认你在正确目录执行命令。
- 重新执行 `pnpm install`。

### Q2: 类型报错 `Type 'string' is not assignable ...`

- 说明字段值不在联合类型允许范围内。
- 优先修改输入值，不要用 `as any` 绕过。

### Q3: JSON 读取失败

- 检查 `data/tasks.json` 是否为合法 JSON。
- 先修复文件格式，再重试命令。

### Q4: 为什么不用 `any`？

- `any` 会直接关闭类型保护，失去 TypeScript 主要价值。
- 入门期推荐用 `unknown` + 类型收窄，或更具体的接口/联合类型。
