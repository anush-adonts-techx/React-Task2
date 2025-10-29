import React, { useState } from "react";

function TaskItem({ task, onToggleComplete, onDeleteTask, onEditTask }) {
  // useState to manage the "editing" state for *this specific item*
  const [isEditing, setIsEditing] = useState(false);

  // useState to manage the form inputs while editing
  const [editTitle, setEditTitle] = useState(task.title);
  const [editPriority, setEditPriority] = useState(task.priority);

  const handleSave = () => {
    if (editTitle.trim()) {
      onEditTask(task.id, editTitle, editPriority);
      setIsEditing(false);
    }
  };

  // Helper function to get the CSS class for priority
  const getPriorityClass = () => {
    switch (task.priority) {
      case "high":
        return "priority-high";
      case "medium":
        return "priority-medium";
      case "low":
        return "priority-low";
      default:
        return "";
    }
  };

  return (
    <li className={`task-item ${getPriorityClass()}`}>
      {isEditing ? (
        // ---------------------------------
        // EDITING VIEW (Mounted when isEditing = true)
        // ---------------------------------
        <div className="task-edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            onClick={handleSave}
            className="btn-icon btn-save"
            title="Save"
          >
            💾
          </button>
        </div>
      ) : (
        // ---------------------------------
        // DEFAULT VIEW (Mounted when isEditing = false)
        // ---------------------------------
        <>
          <div className="task-item-details">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleComplete(task.id)}
            />
            <span
              className={`task-title ${task.completed ? "completed" : ""}`}
              onDoubleClick={() => setIsEditing(true)} // Bonus: edit on double click
            >
              {task.title}
            </span>
          </div>
          <div className="task-item-controls">
            <button
              onClick={() => setIsEditing(true)}
              className="btn-icon btn-edit"
              title="Edit"
            >
              ✏️
            </button>
            <button
              onClick={() => onDeleteTask(task.id)}
              className="btn-icon btn-delete"
              title="Delete"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;
