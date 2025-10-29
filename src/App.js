import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterControls from "./components/FilterControls";

function App() {
  // STATE (Using useState)

  // 1. useState - Array/Object Example
  // We initialize state from localStorage if it exists, otherwise an empty array.
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // 2. useState - Simple Use Case (for theme)
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme : "light";
  });

  // 3. useState - Simple Use Case (for filter)
  const [filter, setFilter] = useState("all"); // 'all', 'pending', 'completed'

  // EFFECTS (Using useEffect)

  // 1. useEffect - Dependency List & Cleanup
  // This effect runs when 'theme' changes.
  useEffect(() => {
    // 1. The "Effect"
    document.body.className = theme; // Apply theme class to body
    localStorage.setItem("theme", theme); // Save theme to localStorage

    // 2. The "Cleanup" (optional)
    // Not needed here, but would run before the effect runs again
    // or when the component unmounts.
  }, [theme]); // 3. The "Dependency List"

  // 2. useEffect - Persisting tasks
  // This effect runs whenever the 'tasks' array changes.
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // HANDLER FUNCTIONS

  const addTask = (title, priority) => {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false,
      priority: priority,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const toggleComplete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const editTask = (id, newTitle, newPriority) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, title: newTitle, priority: newPriority }
          : task
      )
    );
  };

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // FILTERING LOGIC

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") {
      return task.completed;
    }
    if (filter === "pending") {
      return !task.completed;
    }
    return true; // 'all'
  });

  // RENDER
  return (
    <div className={`app-container ${theme}`}>
      <Header currentTheme={theme} toggleTheme={toggleTheme} />
      <main>
        <TaskForm onAddTask={addTask} />
        <FilterControls currentFilter={filter} onSetFilter={setFilter} />
        <TaskList
          tasks={filteredTasks}
          onToggleComplete={toggleComplete}
          onDeleteTask={deleteTask}
          onEditTask={editTask}
        />
      </main>
    </div>
  );
}

export default App;
