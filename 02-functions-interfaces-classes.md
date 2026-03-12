# 02. 函数、接口、类

本章目标：把 Python 的函数和面向对象思维迁移到 TypeScript 的接口驱动设计。

## 知识点 1：函数签名

### Python 语法

```python
def add(a: int, b: int) -> int:
    return a + b
```

### TypeScript 对应语法

```ts
function add(a: number, b: number): number {
  return a + b;
}
```

### 关键区别解析

- 两者都能写参数和返回值类型。
- TS 的函数类型可作为接口/变量类型，组合更灵活。

## 知识点 2：接口（Interface）

### Python 语法（常见写法）

```python
task = {"id": "1", "title": "learn ts", "done": False}
```

### TypeScript 对应语法

```ts
interface Task {
  id: string;
  title: string;
  done: boolean;
}
```

### 关键区别解析

- Python 字典结构默认不受强约束。
- TS 接口可以把“隐式字段约定”变成“显式类型契约”。

## 知识点 3：类与封装

### Python 语法

```python
class Counter:
    def __init__(self):
        self.value = 0

    def inc(self):
        self.value += 1
```

### TypeScript 对应语法

```ts
class Counter {
  private value = 0;

  public inc(): void {
    this.value += 1;
  }

  public getValue(): number {
    return this.value;
  }
}
```

### 关键区别解析

- TS 的 `private/public` 是更明确的封装边界。
- 公共方法建议显式返回类型，接口更稳定。

## 知识点 4：泛型（入门）

### Python 语法

```python
def first(items):
    return items[0]
```

### TypeScript 对应语法

```ts
function first<T>(items: T[]): T {
  return items[0];
}
```

### 关键区别解析

- TS 泛型可在复用时保持类型信息，不丢失精度。

## 可运行示例

- Python: `examples/python/02-functions-interfaces-classes/functions_classes.py`
- TypeScript: `examples/ts/02-functions-interfaces-classes/functions_interfaces_classes.ts`

## 小练习

1. 定义 `interface User { id: string; name: string }` 并声明一个 `users` 数组。
2. 写一个 `findById<T extends { id: string }>(items: T[], id: string): T | undefined`。

## 参考答案

```ts
interface User {
  id: string;
  name: string;
}

const users: User[] = [{ id: "u1", name: "Alice" }];

function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}
```
