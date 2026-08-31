import { useEffect, useRef, useState } from "react";
import { useTaskList } from "../hooks/useTaskList";

export function Input() {
  const { addItem } = useTaskList();
  const [description, setDescription] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    addItem(description);
    setDescription("");
    inputRef.current?.focus();
  }

  return (
    <section className="todo-section">
      <h1>TodoInput</h1>

      <form className="todo-input-card" onSubmit={handleSubmit}>
        <div className="input-row">
          <span className="input-label">Todo</span>
          <input
            ref={inputRef}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="New Todo"
          />
        </div>

        <button className="primary-button" type="submit">
          Add new task
        </button>
      </form>
    </section>
  );
}
