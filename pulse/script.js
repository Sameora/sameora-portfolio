
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuBtn.textContent = nav.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");

function updateCounts() {
    const tasks = taskList.querySelectorAll("li");
    const completed = taskList.querySelectorAll("li.done");
    taskCount.textContent = tasks.length + " tasks";
    completedCount.textContent = completed.length + " completed";
}

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const value = taskInput.value.trim();
    if (!value) return;

    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const label = document.createElement("span");
    label.textContent = value;

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.className = "delete-task";
    remove.type = "button";

    checkbox.addEventListener("change", () => {
        li.classList.toggle("done", checkbox.checked);
        updateCounts();
    });

    remove.addEventListener("click", () => {
        li.remove();
        updateCounts();
    });

    li.append(checkbox, label, remove);
    taskList.appendChild(li);
    taskInput.value = "";
    updateCounts();
});
