import { useState } from "react";
import "./App.css";




function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
   if (!task.trim()) {
  return;
}

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  function completeTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((item) => item.id !== id));
  }

  return (
    <div className="app">
      <div className="todo-container">
        <h1>My To-Do List</h1>

        <div className="input-area">
          <input
  type="text"
  placeholder="Enter a task..."
  value={task}
  onChange={(e) => setTask(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      addTask();
    }
  }}
/>

          <button onClick={addTask}>Enter</button>
        </div>

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add a task!</p>
          ) : (
            tasks.map((item) => (
              <div className="task" key={item.id}>
                <span
                  className={item.completed ? "completed" : ""}
                  onClick={() => completeTask(item.id)}
                >
                  {item.text}
                </span>

                <button onClick={() => deleteTask(item.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <p className="count">
          Remaining tasks: {tasks.filter((item) => !item.completed).length}
        </p>
      </div>
    </div>
  );

}

export default App;