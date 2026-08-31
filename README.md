# Todo List

This project is a ReactJS todo list application built with Vite.

## Features

- Add a new todo
- Edit a pending todo
- Mark a todo as completed
- Untick a completed todo
- Delete a completed todo
- Filter all, done, and pending todos
- Show completed todos before pending todos
- Show an empty message when no todo is available

## Project Structure

```text
src/
  components/
    Filters.jsx
    Input.jsx
    Item.jsx
    List.jsx
  context/
    AppContext.jsx
  data/
    initialItems.js
  hooks/
    useTaskList.js
  utils/
    listHelpers.js
  App.jsx
  main.jsx
  styles.css
```

## Scripts

```bash
npm install
npm run dev
npm run build
```
