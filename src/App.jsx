import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import TaskInput from "./components/TaskInput.jsx";
import TaskList from "./components/TaskList.jsx";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.className = theme;
  }, [theme]);

  const handleAddTask = (text) => {
    const nuevaTarea = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
    };
    setTasks((prev) => [nuevaTarea, ...prev]);
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((tarea) => tarea.id !== id));
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((tarea) =>
        tarea.id === id ? { ...tarea, completed: !tarea.completed } : tarea
      )
    );
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const tareasPendientes = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app-container">
      <Header theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="app-main">
        <section className="task-input-section" aria-label="Agregar nueva tarea">
          <TaskInput onAddTask={handleAddTask} />
        </section>

        <section className="task-list-section" aria-label="Lista de tareas">
          <div className="task-summary">
            <span>
              {tasks.length === 0
                ? "No hay tareas"
                : `${tareasPendientes} pendiente${
                    tareasPendientes === 1 ? "" : "s"
                  } de ${tasks.length}`}
            </span>
          </div>
          <TaskList
            tasks={tasks}
            onDeleteTask={handleDeleteTask}
            onToggleTask={handleToggleTask}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>Mi Primera Aplicación en React &copy; 2026</p>
      </footer>
    </div>
  );
}

export default App;
