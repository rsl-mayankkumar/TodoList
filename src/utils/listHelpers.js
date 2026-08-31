export function getOrderedItems(items) {
  return [...items].sort((first, second) => {
    if (first.completed === second.completed) {
      return first.id - second.id;
    }

    return first.completed ? -1 : 1;
  });
}

export function getVisibleItems(items, filter) {
  const orderedItems = getOrderedItems(items);

  if (filter === "done") {
    return orderedItems.filter((item) => item.completed);
  }

  if (filter === "todo") {
    return orderedItems.filter((item) => !item.completed);
  }

  return orderedItems;
}
