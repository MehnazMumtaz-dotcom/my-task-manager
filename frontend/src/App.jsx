import React, { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editTask, setEditTask] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    try {
      const res = await fetch("http://127.0.0.1:8000/tasks");
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  }

  async function addTask() {
    if (!newTask.trim()) return;
    try {
      await fetch("http://127.0.0.1:8000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTask }),
      });
      setNewTask("");
      fetchTasks();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  }

  async function deleteTask(id) {
    try {
      await fetch(`http://127.0.0.1:8000/tasks/${id}`, {
        method: "DELETE",
      });
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  }

  
  function startEditing(index) {
    setEditIndex(index);
    setEditTask(tasks[index].title);
  }

  
  async function updateTask(id) {
    if (!editTask.trim()) return;
    try {
      await fetch(`http://127.0.0.1:8000/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editTask }),
      });
      setEditIndex(null);
      setEditTask("");
      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>Task Manager</h1>
     {/* Input and Add button*/}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter new task"
          style={{ flex: "1", minWidth: "200px", padding: "8px" }}
        />
        <button
          onClick={addTask}
          style={{
            padding: "8px 15px",
            cursor: "pointer",
            backgroundColor: "green",
            color: "white",
            border: "none",
          }}
        >
          Add Task
        </button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task, index) => (
          <li
            key={task.id}
            style={{
              marginBottom: "15px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          >
            {editIndex === index ? (
              <>
                <input
                  type="text"
                  value={editTask}
                  onChange={(e) => setEditTask(e.target.value)}
                  style={{ width: "100%", padding: "5px", marginBottom: "10px" }}
                />
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button
                    onClick={() => updateTask(task.id)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "blue",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditIndex(null)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "gray",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <span>{task.title}</span>
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    flexWrap: "wrap", // Responsive adjustment
                    marginTop: "10px",
                  }}
                >
                  <button
                    onClick={() => startEditing(index)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "orange",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;








