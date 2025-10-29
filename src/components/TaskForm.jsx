import React, { useState } from "react";

function TaskForm({ onAddTask }) {
  // useState - Multiple State Values to control the form
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("low");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents browser refresh
    if (title.trim()) {
      onAddTask(title, priority);
      setTitle(""); // Reset form field
      setPriority("low"); // Reset priority
    }
  };

  return (
    // Handling form input and submission
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={title} // Controlled component
        onChange={(e) => setTitle(e.target.value)} // Handling form input
        required
      />
      <select
        value={priority} // Controlled component
        onChange={(e) => setPriority(e.target.value)} // Handling form input
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit" className="btn-add">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
