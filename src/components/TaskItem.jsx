function TaskItem({ task, onDelete, onToggle }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Marcar ${task.text} como ${
          task.completed ? "pendiente" : "completada"
        }`}
      />
      <span className="task-text">{task.text}</span>
      <button
        type="button"
        className="task-delete"
        onClick={() => onDelete(task.id)}
        aria-label={`Eliminar tarea: ${task.text}`}
        title="Eliminar"
      >
        ×
      </button>
    </li>
  );
}

export default TaskItem;
