from fastapi import FastAPI, HTTPException

from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


class Task(BaseModel):
    id: int
    title: str


class TaskInput(BaseModel):
    title: str

tasks = []
next_id = 1

@app.post('/tasks')

def create_task(task: TaskInput):
    global next_id
    new_task = {"id": next_id, "title": task.title}
    tasks.append(new_task)
    next_id += 1
    return new_task


@app.get('/tasks')

def get_tasks():
    return tasks


@app.put("/tasks/{task_id}")

def update_task(task_id: int, updated_task: TaskInput):
    for task in tasks:
        if task['id'] == task_id:
            task['title'] = updated_task.title
            return task
    raise HTTPException(status_code=404, detail="Task not found")


@app.delete("/tasks/{task_id}")

def delete_task(task_id: int):
    global tasks
    tasks = [t for t in tasks if t['id'] != task_id]
    return {"message": "Task deleted successfully"}


