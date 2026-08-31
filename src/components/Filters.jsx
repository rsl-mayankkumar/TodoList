import { useTaskList } from "../hooks/useTaskList";

const filters = [
  { label: "All", value: "all" },
  { label: "Done", value: "done" },
  { label: "Todo", value: "todo" },
];

export function Filters() {
  const { filter, items, setFilter } = useTaskList();

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="filter-row">
      {filters.map((item) => (
        <button
          key={item.value}
          className={
            filter === item.value ? "filter-button selected" : "filter-button"
          }
          type="button"
          onClick={() => setFilter(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
