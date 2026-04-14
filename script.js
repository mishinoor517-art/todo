let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

function addTask() {
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span class="text">${task}</span>
        <div class="btns">
            <button class="edit" onclick="editTask(this)">✏️</button>
            <button class="delete" onclick="deleteTask(this)">🗑️</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
}

function deleteTask(button) {
    button.closest("li").remove();
}

function editTask(button) {
    let li = button.closest("li");
    let text = li.querySelector(".text");

    let newTask = prompt("Edit task:", text.innerText);

    if (newTask !== null && newTask.trim() !== "") {
        text.innerText = newTask;
    }
}

// ENTER key support
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});