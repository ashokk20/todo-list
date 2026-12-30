// The name under which tasks are kept in localStorage
const STORAGE_KEY = 'todo-tasks';

// ---------- Page elements ----------
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const message = document.getElementById('message');
const list = document.getElementById('task-list');
const filters = document.getElementById('filters');
const emptyText = document.getElementById('empty');
const count = document.getElementById('count');
const clearButton = document.getElementById('clear-done');

// ---------- State: everything the app remembers ----------
let tasks = load();      // e.g. [{ id: 1, text: 'Buy milk', done: false }]
let filter = 'all';      // 'all', 'active' or 'done'

// ---------- Saving and loading ----------

// Check that one saved item really looks like a task
function isTask(item) {
  return item !== null && typeof item === 'object' &&
    typeof item.id === 'number' &&
    typeof item.text === 'string' &&
    typeof item.done === 'boolean';
}

// Read the saved text and turn it back into an array.
// Bad or missing data gives an empty or cleaned list, never a crash.
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data.filter(isTask) : [];
  } catch (error) {
    return [];
  }
}

// localStorage only holds text, so the array is converted with JSON.stringify
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    message.textContent = 'Could not save. Browser storage is full or blocked.';
  }
}

// ---------- Drawing the page ----------

// Build one <li>: checkbox, text and Delete button
function createTaskElement(task) {
  const li = document.createElement('li');
  li.className = task.done ? 'task done' : 'task';
  li.dataset.id = task.id;

  const label = document.createElement('label');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.done;
  checkbox.dataset.action = 'toggle';

  const text = document.createElement('span');
  text.textContent = task.text; // textContent never runs typed HTML

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'delete-button';
  remove.textContent = 'Delete';
  remove.dataset.action = 'delete';
  remove.setAttribute('aria-label', 'Delete task: ' + task.text);

  label.append(checkbox, text);
  li.append(label, remove);
  return li;
}

// Rebuild the whole list from the tasks array
function render() {
  const visible = tasks.filter((task) => {
    if (filter === 'active') return !task.done;
    if (filter === 'done') return task.done;
    return true;
  });

  list.replaceChildren(...visible.map(createTaskElement));

  const left = tasks.filter((task) => !task.done).length;
  count.textContent = left + (left === 1 ? ' task left' : ' tasks left');

  const emptyMessages = {
    all: 'No tasks yet. Add your first one above.',
    active: 'No active tasks.',
    done: 'No completed tasks yet.'
  };
  emptyText.textContent = visible.length ? '' : emptyMessages[filter];

  clearButton.disabled = !tasks.some((task) => task.done);

  filters.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.filter === filter);
  });
}

// Save and redraw after any change
function update() {
  save();
  render();
}

// ---------- Events ----------

// Add a task: runs for both the Add button and the Enter key
form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading
  const text = input.value.trim();

  if (!text) {
    message.textContent = 'Please type a task first.';
    input.focus();
    return;
  }

  const nextId = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
  tasks.push({ id: nextId, text: text, done: false });

  message.textContent = '';
  input.value = '';
  input.focus();
  if (filter === 'done') filter = 'all'; // so the new task is visible
  update();
});

input.addEventListener('input', () => { message.textContent = ''; });

// Event delegation: one listener handles every checkbox and Delete button
list.addEventListener('click', (event) => {
  const action = event.target.dataset.action;
  if (!action) return;

  const item = event.target.closest('li');
  const id = Number(item.dataset.id);
  const position = [...list.children].indexOf(item);

  if (action === 'toggle') {
    tasks = tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task);
  } else if (action === 'delete') {
    tasks = tasks.filter((task) => task.id !== id);
  }
  update();

  // The list was rebuilt, so put keyboard focus back in a sensible place
  const next = list.children[Math.min(position, list.children.length - 1)];
  if (next) next.querySelector('[data-action="' + action + '"]').focus();
  else input.focus();
});

filters.addEventListener('click', (event) => {
  const chosen = event.target.dataset.filter;
  if (!chosen) return;
  filter = chosen;
  render();
});

clearButton.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.done);
  update();
  input.focus();
});

// Keep two open tabs in step with each other
window.addEventListener('storage', () => {
  tasks = load();
  render();
});

// ---------- Start ----------
render();
