# Interactive To-Do List with LocalStorage

InternCircle | Full Stack Web Development | Project 02

A task manager built with HTML, CSS and plain JavaScript. Tasks stay after the page is reloaded.

## Features
- Add tasks with the Add button or the Enter key; empty tasks are rejected
- Mark tasks complete (checkbox) and delete them
- All, Active and Done filters, Clear completed, and a tasks-left counter
- Saved with localStorage; corrupted data does not break the page
- Typed text is shown with `textContent`, so it is never run as HTML

## Files
```
todo-list/
├── index.html
├── style.css
├── app.js
└── README.md
```

## Run locally
Open the folder in VS Code, then right-click `index.html` and choose **Open with Live Server**.

## How data is saved and loaded
All tasks live in one array. After each change, `JSON.stringify` turns it into text and `localStorage.setItem` stores it under `todo-tasks`. On page load, `JSON.parse` inside `try/catch` turns the text back into an array, and invalid items are skipped.

Data stays in the same browser on the same device. It does not sync between devices.

## Deploy with GitHub Pages
1. Create a public repository named `todo-list`.
2. Upload the contents of this folder.
3. Settings > Pages > Deploy from a branch > **main**, **/ (root)** > Save.

## Author
Ashok Choudhary ([GitHub](https://github.com/ashokk20))
