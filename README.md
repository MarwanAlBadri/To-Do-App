# 📝 To-Do App

A simple and clean to-do list app built with vanilla JavaScript and SCSS, organized into small ES modules.

## ✨ Features

- Add new tasks
- Mark tasks as complete / incomplete
- Delete tasks
- Empty-state screen when there are no tasks
- Dark mode toggle
- Tasks and theme saved in `localStorage`, so they stay after a refresh

## 🛠 Tech stack

HTML5 · SCSS (with mixins) · Vanilla JavaScript (ES modules) · Vite

## 🚀 Getting started

```bash
git clone https://github.com/MarwanAlBadri/To-Do-App.git
cd To-Do-App
npm install
npm start
```

## 📂 Project structure

```
index.html
index.js                  # Entry point
styles.scss, mixins.scss  # Styles
scripts/
  addTask.js, deleteTask.js, toggleCompleteTasks.js
  renderTaskList.js, renderEmptyState.js
  darkModeToggle.js
  fetchData.js, saveToDB.js   # localStorage read / write
  initDataOnStart.js, initTaskListeners.js, elements.js
```

## 👤 Author

**Marwan Al-Badri** — Junior Front-End Developer (React.js & TypeScript)

- GitHub: [@MarwanAlBadri](https://github.com/MarwanAlBadri)
