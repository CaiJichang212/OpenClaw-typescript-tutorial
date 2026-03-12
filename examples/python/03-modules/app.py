from services import TaskService

service = TaskService()
service.create("read module docs")
service.create("split app into modules")

print("Python module demo")
print(f"tasks={len(service.tasks)}, done={service.count_done()}")
