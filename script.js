function addTask()
 {
    let taskTime = document.getElementById("taskTime");
    let taskInput = document.getElementById("taskInput");

    let taskText = taskInput.value.trim();
    let timeValue = taskTime.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let addedTime = timeValue
        ? new Date(timeValue).toLocaleString()
        : new Date().toLocaleString();

    let li = document.createElement("li");

    li.innerHTML = `
        <div class="task-content">
            <span class="task-text">${taskText}</span>
            <small>Added: ${addedTime}</small>
        </div>
        <div class="task-buttons">
            <button onclick="completeTask(this)">✔</button>
            <button onclick="editTask(this)">✏</button>
            <button onclick="deleteTask(this)">❌</button>
        </div>
    `;

    document.getElementById("pendingList").appendChild(li);

    taskInput.value = "";
    taskTime.value = "";
}

function completeTask(button) {
    let li = button.parentElement.parentElement;

  
    if (li.classList.contains("completed")) return;

    li.classList.add("completed");

    let completedTime = new Date().toLocaleString();
    let info = li.querySelector("small");
    info.innerText += " | Completed: " + completedTime;

    // ✅ MOVE TO COMPLETED LIST
    document.getElementById("completedList").appendChild(li);
}

function editTask(button) {
    let li = button.parentElement.parentElement;
    let taskTextEl = li.querySelector(".task-text");

    let newText = prompt("Edit Task", taskTextEl.innerText);

    if (newText !== null && newText.trim() !== "") {
        taskTextEl.innerText = newText;
    }
}

function deleteTask(button) {
    button.parentElement.parentElement.remove();
}
