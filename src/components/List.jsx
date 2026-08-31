import { Item } from "./Item";
import { useTaskList } from "../hooks/useTaskList";

export function List() {
  const { items, visibleItems } = useTaskList();

  return (
    <section className="todo-section">
      <h2>TodoList</h2>

      <div className="todo-list">
        {items.length === 0 || visibleItems.length === 0 ? (
          <p className="empty-message">No todo is available</p>
        ) : (
          visibleItems.map((item) => <Item key={item.id} item={item} />)
        )}
      </div>
    </section>
  );
}
