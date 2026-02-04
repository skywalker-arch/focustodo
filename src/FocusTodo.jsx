import { useState, useEffect } from "react";
import "./FocusTodo.css";

function FocusTodo() {
  const [title, setTitle] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [notes, setNotes] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("todos");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editTaskId, setEditTaskId] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(e) {
    e.preventDefault();

    if (!title || !dateTime) return;

    if (isEditing) {
      const updatedTasks = tasks.map((task) =>
        task.id === editTaskId
          ? { ...task, title, dateTime, notes }
          : task
      );
      setTasks(updatedTasks);
      setIsEditing(false);
      setEditTaskId(null);
    } else {
      const task = {
        id: Date.now(),
        title,
        dateTime,
        notes,
        done: false,
      };
      setTasks([...tasks, task]);
      scheduleReminder(task);
    }

    setTitle("");
    setDateTime("");
    setNotes("");
  }

  function toggleDone(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    setTasks(updatedTasks);
  }

  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  function editTask(task) {
    setTitle(task.title);
    setDateTime(task.dateTime);
    setNotes(task.notes);
    setIsEditing(true);
    setEditTaskId(task.id);
  }

  function scheduleReminder(task) {
    const timeDiff = new Date(task.dateTime) - new Date();

    if (timeDiff > 0) {
      setTimeout(() => {
        alert(`Reminder: ${task.title}`);
      }, timeDiff);
    }
  }

  return (
    <div className="todo-wrapper">
      <h1>Focus Planner</h1>
      <p className="tagline">Plan it. Do it. Move on.</p>

      <form onSubmit={addTask} className="todo-form">
        <input
          type="text"
          placeholder="Activity title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
        />

        <textarea
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button>{isEditing ? "Update Activity" : "Add Activity"}</button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? "done" : ""}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleDone(task.id)}
            />

            <div className="task-content">
              <strong>{task.title}</strong>
              <span>{new Date(task.dateTime).toLocaleString()}</span>
              {task.notes && <p>{task.notes}</p>}
            </div>

            <div className="task-actions">
              <button onClick={() => editTask(task)} className="edit-btn">
                Edit
              </button>
              <button onClick={() => deleteTask(task.id)} className="delete-btn">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FocusTodo;