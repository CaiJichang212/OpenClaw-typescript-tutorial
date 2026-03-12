from dataclasses import dataclass
from typing import List, Optional, TypeVar


def add(a: int, b: int) -> int:
    return a + b


@dataclass
class Task:
    id: str
    title: str
    done: bool


class TaskService:
    def __init__(self) -> None:
        self.tasks: List[Task] = []

    def create(self, title: str) -> Task:
        task = Task(id=str(len(self.tasks) + 1), title=title, done=False)
        self.tasks.append(task)
        return task

    def find_by_id(self, task_id: str) -> Optional[Task]:
        for task in self.tasks:
            if task.id == task_id:
                return task
        return None


T = TypeVar("T")  # 泛型类型变量


def first(items: List[T]) -> T:
    return items[0]


service = TaskService()
service.create("learn typescript")
service.create("build task cli")

print("add(3, 5) =", add(3, 5))
print("first titles =", first([task.title for task in service.tasks]))
print("find_by_id('1') =", service.find_by_id("1"))
