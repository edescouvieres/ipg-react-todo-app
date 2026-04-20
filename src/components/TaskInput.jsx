import { useState } from "react";

function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const texto = inputValue.trim();
    if (texto === "") return;
    onAddTask(texto);
    setInputValue("");
  };

  const inputVacio = inputValue.trim() === "";

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input-field"
        placeholder="¿Qué necesitas hacer?"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        aria-label="Nueva tarea"
        maxLength={120}
      />
      <button
        type="submit"
        className="task-input-button"
        disabled={inputVacio}
      >
        Agregar
      </button>
    </form>
  );
}

export default TaskInput;
