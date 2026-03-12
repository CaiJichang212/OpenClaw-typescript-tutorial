from dataclasses import dataclass
from typing import Literal

TaskStatus = Literal["todo", "done"]


@dataclass
class Task:
    id: str
    title: str
    status: TaskStatus
