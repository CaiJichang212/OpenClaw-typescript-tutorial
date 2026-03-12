# 00. 环境配置与运行方式

## 学习前提

- 你已熟悉 Python 基础语法（函数、类、列表/字典）。
- 你还没有 TypeScript 经验。

## 安装检查

```bash
node -v
pnpm -v
python3 --version
```

建议：

- Node.js: 22+
- pnpm: 9+
- Python: 3.10+

## 为什么用 `pnpm + tsx`

- `pnpm` 管理依赖更快、更稳定。
- `tsx` 可以直接运行 `.ts` 文件，降低入门门槛，不必先打包。

什么是tsx？

> tsx = TypeScript Execute，无需编译直接运行 `.ts` 文件，基于 esbuild 实现极速编译。

## 快速运行第一个 TypeScript 文件

### 首次配置（如有权限问题，可使用 bun 或自行配置全局）

```bash
# 1. 初始化项目
pnpm init

# 2. 安装 tsx
bun add -d tsx   # 或 pnpm add -D tsx

# 3. 添加运行脚本（可选，直接用 pnpm exec tsx 也可）
```

### 运行命令

```bash
pnpm tsx examples/ts/01-basics/types.ts
```

> 注意：路径是相对于项目根目录。

## 教程中统一命令规范

- Python 示例：`python3 <file>.py`
- TS 示例：`pnpm tsx <file>.ts`
- 项目校验：`pnpm check`（在 `projects/task-cli` 内执行）

## 目录说明

```text
typescript-tutorial/
├── examples/
│   ├── python/
│   └── ts/
└── projects/
    └── task-cli/
```

## 心智迁移提示

- Python 重点是“运行时正确”。
- TypeScript 增加“编译期正确”。
- 目标不是写更多类型，而是用类型减少错误和沟通成本。

