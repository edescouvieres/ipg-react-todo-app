import TaskItem from "./TaskItem.jsx";

function TaskList({ tasks, onDeleteTask, onToggleTask }) {
  if (tasks.length === 0) {
    return (
      <p className="task-empty">
        Comienza agregando tu primera tarea.
      </p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((tarea) => (
        <TaskItem
          key={tarea.id}
          task={tarea}
          onDelete={onDeleteTask}
          onToggle={onToggleTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
