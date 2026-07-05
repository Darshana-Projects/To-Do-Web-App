function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskList = document.getElementById("taskList");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <strong>${taskInput.value}</strong><br>
        <small>${taskDate.value || "No Date & Time"}</small><br><br>
        <button onclick="toggleComplete(this)">Complete</button>
        <button onclick="editTask(this)">Edit</button>
        <button onclick="deleteTask(this)">Delete</button>
    `;

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
}

function toggleComplete(button) {
    button.parentElement.classList.toggle("completed");
}

function editTask(button) {
    const task = button.parentElement.querySelector("strong");
    const newTask = prompt("Edit Task:", task.innerText);

    if (newTask !== null && newTask.trim() !== "") {
        task.innerText = newTask;
    }
}

function deleteTask(button) {
    button.parentElement.remove();
}