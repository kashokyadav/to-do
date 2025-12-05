// Load tasks on page load
document.addEventListener("DOMContentLoaded", loadTasks);

document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
    let taskText = document.getElementById("taskInput").value;
    let dueDate = document.getElementById("dueDate").value;

    if (taskText.trim() === "") {
        alert("Please enter a task");
        return;
    }

    let task = {
        text: taskText,
        date: dueDate,
        completed: false
    };

    saveTask(task);
    displayTask(task);
    document.getElementById("taskInput").value = "";
    document.getElementById("dueDate").value = "";
}

function displayTask(task) {
    let list = document.getElementById("taskList");

    let li = document.createElement("li");
    li.innerHTML = `
        <span class="${task.completed ? 'completed' : ''}">
            ${task.text} 
            <small>${task.date ? " (Due: " + task.date + ")" : ""}</small>
        </span>
        <div>
            <button onclick="markDone(this)">✔</button>
            <button onclick="deleteTask(this)">✖</button>
        </div>
    `;

    list.appendChild(li);
}

function markDone(button) {
    let li = button.parentElement.parentElement;
    li.querySelector("span").classList.toggle("completed");
    updateStorage();
}

function deleteTask(button) {
    let li = button.parentElement.parentElement;
    li.remove();
    updateStorage();
}

// Save in localStorage
function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => displayTask(task));
}

function updateStorage() {
    let listItems = document.querySelectorAll("#taskList li");
    let tasks = [];

    listItems.forEach(li => {
        let span = li.querySelector("span");
        tasks.push({
            text: span.childNodes[0].nodeValue.trim(),
            date: span.querySelector("small") 
                ? span.querySelector("small").innerText.replace(" (Due: ", "").replace(")", "")
                : "",
            completed: span.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
