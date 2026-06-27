import React, { useEffect, useState } from "react";
import Taskform from "./Components/Taskform";
import Tasklist from "./Components/Tasklist";
import ProgressTracker from "./Components/ProgressTracker";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  // Save tasks whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateTask = (updatedTask, index) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const clearTasks = () => {
    setTasks([]);
  };

  return (
    <div>
      <h1>FlowMind App</h1>

      <h4>
        Welcome to FlowMind, your personal task management and progress
        tracking application.
      </h4>

      <Taskform addTask={addTask} />

      <br />

      <Tasklist
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <ProgressTracker tasks={tasks} />

      {tasks.length > 0 && (
        <button onClick={clearTasks} className="clear-btn">
          Clear All Tasks
        </button>
      )}
    </div>
  );
}