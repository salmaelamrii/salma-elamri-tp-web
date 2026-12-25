const STORAGE_KEY = "tasks";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const counter = document.querySelector("#counter");
const errorMessage = document.querySelector("#error");
const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveAndRender() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    renderTasks();
}

function createButton(text, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.addEventListener("click", onClick);
    return button;
}

function editTask(task) {
    const newText = prompt("Modifier la tâche :", task.text);
    if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        saveAndRender();
    }
}

function createTaskItem(task) {
    const item = document.createElement("li");
    item.classList.toggle("done", task.done);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Terminer : ${task.text}`);
    checkbox.addEventListener("change", () => {
        task.done = checkbox.checked;
        saveAndRender();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const editButton = createButton("Modifier", () => editTask(task));
    const deleteButton = createButton("Supprimer", () => {
        tasks = tasks.filter((other) => other.id !== task.id);
        saveAndRender();
    });

    item.append(checkbox, text, editButton, deleteButton);
    return item;
}

function renderTasks() {
    const visibleTasks = tasks.filter((task) => {
        if (currentFilter === "active") {
            return !task.done;
        }
        if (currentFilter === "done") {
            return task.done;
        }
        return true;
    });

    taskList.replaceChildren(...visibleTasks.map(createTaskItem));
    const remaining = tasks.filter((task) => !task.done).length;
    counter.textContent = `Tâches restantes : ${remaining}`;
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();

    if (text === "") {
        errorMessage.textContent = "La tâche ne peut pas être vide.";
        return;
    }

    errorMessage.textContent = "";
    tasks.push({ id: Date.now(), text, done: false });
    taskForm.reset();
    saveAndRender();
});

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        filterButtons.forEach((other) => {
            other.setAttribute("aria-pressed", String(other === button));
        });
        renderTasks();
    });
});

renderTasks();
