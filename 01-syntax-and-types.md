# 01. 基础语法与类型系统

本章目标：完成从 Python 动态类型到 TypeScript 静态类型的第一步迁移。

## 知识点 1：变量与基本类型

### Python 语法

```python
name = "Alice"
age = 28
is_active = True
```

### TypeScript 对应语法

```ts
const name: string = "Alice";
const age: number = 28;
const isActive: boolean = true;
```

### 关键区别解析

- Python 变量类型在运行时决定。
- TypeScript 在编译阶段就会校验类型。
- `const/let` 明确变量可变性，提升可维护性。

## 知识点 2：列表/字典 vs 数组/对象

### Python 语法

```python
tags = ["study", "typescript"]
user = {"id": 1, "name": "Alice"}
```

### TypeScript 对应语法

```ts
const tags: string[] = ["study", "typescript"];
const user: { id: number; name: string } = { id: 1, name: "Alice" };
```

### 关键区别解析

- TS 可以对对象结构进行严格约束。
- 一旦字段缺失或类型不匹配，编译即报错。

## 知识点 3：联合类型与字面量类型

### Python 语法

```python
status = "todo"  # 约定值，但无编译期校验
```

### TypeScript 对应语法

```ts
type TaskStatus = "todo" | "in_progress" | "done";
const status: TaskStatus = "todo";
```

### 关键区别解析

- Python 多靠注释/约定控制取值。
- TS 可用字面量联合约束合法值，减少状态分支错误。

## 知识点 4：可选值与空值

### Python 语法

```python
due_date = None
```

### TypeScript 对应语法

```ts
let dueDate: string | undefined;
dueDate = "2026-03-12";
```

### 关键区别解析

- TS 需要显式声明可能为空的类型。
- 这会强制你在访问前做空值处理。

## 可运行示例

- Python: `examples/python/01-basics/types.py`
- TypeScript: `examples/ts/01-basics/types.ts`

## 小练习

1. 把 Python 的 `priority = "high"` 改为 TS 并限制只允许 `"low" | "medium" | "high"`。
2. 把 Python 的 `scores = [90, 85, 88]` 改为 TS 并显式标注类型。

## 参考答案

```ts
type TaskPriority = "low" | "medium" | "high";
const priority: TaskPriority = "high";
const scores: number[] = [90, 85, 88];
```
