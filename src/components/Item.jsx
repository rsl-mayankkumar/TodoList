import { useEffect, useRef, useState } from "react";
import { useTaskList } from "../hooks/useTaskList";

export function Item({ item }) {
  const { completeItem, editItem, deleteItem } = useTaskList();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.description);
  const editInputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
    }
  }, [isEditing]);

  function handleConfirm() {
    editItem(item.id, editText);
    setIsEditing(false);
  }

  function handleCancel() {
    setEditText(item.description);
    setIsEditing(false);
  }

  function handleDelete() {
    const shouldDelete = window.confirm("Delete this todo?");

    if (shouldDelete) {
      deleteItem(item.id);
    }
  }

  if (isEditing) {
    return (
      <div className="todo-item">
        <input
          ref={editInputRef}
          className="edit-input"
          value={editText}
          onChange={(event) => setEditText(event.target.value)}
        />
        <div className="actions">
          <button className="edit-button" type="button" onClick={handleConfirm}>
            Confirm
          </button>
          <button className="edit-button" type="button" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-item">
      <span className={item.completed ? "todo-text done-text" : "todo-text"}>
        {item.description}
      </span>

      <div className="actions">
        {item.completed ? (
          <>
            <input
              className="complete-checkbox"
              type="checkbox"
              checked={item.completed}
              onChange={() => completeItem(item.id)}
            />
            <button className="delete-button" type="button" onClick={handleDelete}>
              Delete
            </button>
          </>
        ) : (
          <>
            <input
              className="complete-checkbox"
              type="checkbox"
              checked={item.completed}
              onChange={() => completeItem(item.id)}
            />
            <button
              className="edit-button"
              type="button"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
          </>
        )}
      </div>
    </div>
  );
}
