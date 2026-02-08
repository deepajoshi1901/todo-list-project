function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = taskText + "<span class='delete' onclick='removeTask(this)'>❌</span>";

    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
}

function removeTask(element) {
    element.parentElement.remove();
}
