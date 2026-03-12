from typing import List
from models import Task


class TaskService:
    def __init__(self) -> None:
        self.tasks: List[Task] = []

    def create(self, title: str) -> Task:
        task = Task(id=str(len(self.tasks) + 1), title=title, status="todo")
        self.tasks.append(task)
        return task

    def count_done(self) -> int:
        return len([task for task in self.tasks if task.status == "done"])
