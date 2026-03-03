const taskTitle = document.getElementById("taskTitle");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

const modalOverlay = document.getElementById("modalOverlay");
const modalMessage = document.getElementById("modalMessage");
const closeModal = document.getElementById("closeModal");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function animateCounter(element, target) {
    let start = 0;
    let increment = target / 20;
    let interval = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 20);
}

function updateStats() {
    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;
    let pending = total - completed;

    animateCounter(totalCount, total);
    animateCounter(completedCount, completed);
    animateCounter(pendingCount, pending);
}

function showModal(message) {
    modalMessage.textContent = message;
    modalOverlay.style.display = "flex";
}

closeModal.addEventListener("click", () => {
    modalOverlay.style.display = "none";
});

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <div>
                <strong>${task.title}</strong>
                <small>Priority: ${task.priority}</small>
                <small>Due: ${task.dueDate || "No date"}</small>
            </div>
            <div class="task-actions">
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="deleteTask(${index})">✕</button>
            </div>
        `;
        taskList.appendChild(li);
    });
    updateStats();
}

function addTask() {
    if (!taskTitle.value.trim()) {
        showModal("Task cannot be empty.");
        return;
    }

    tasks.push({
        title: taskTitle.value,
        priority: priority.value,
        dueDate: dueDate.value,
        completed: false
    });

    taskTitle.value = "";
    dueDate.value = "";

    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

addTaskBtn.addEventListener("click", addTask);

renderTasks();