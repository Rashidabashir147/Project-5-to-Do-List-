const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function createTask(task) {
    let li = document.createElement("li");
    li.className = "relative bg-purple-100 border border-purple-300 p-4 text-xl mb-2 rounded";
    li.innerHTML = `
        <div class="flex items-center">
            <input type="checkbox" onchange="toggleTask(this)" class="mr-3 w-5 h-5 cursor-pointer">
            <span>${task}</span>
        </div>
        <span onclick="deleteTask(this)"
        class="absolute top-0 right-0 w-16 h-full flex items-center justify-center bg-red-500 text-white text-3xl cursor-pointer hover:bg-red-600 rounded-r">
            &times;
        </span>
    `;

    taskList.appendChild(li);
}
function addTask() {
    let task = taskInput.value.trim();
    if (task == "") {
        alert("Please enter a task");
        return;
    }
    createTask(task);
    taskInput.value = "";
    savedata();
    updateCount();
}
function toggleTask(checkBox) {

    let text = checkBox.nextElementSibling;
    let li = checkBox.closest("li");

    if (checkBox.checked) {
        text.classList.add("line-through", "text-gray-500");
        li.classList.remove("bg-purple-100");
        li.classList.add("bg-green-100");
    } else {
        text.classList.remove("line-through", "text-gray-500");
        li.classList.remove("bg-green-100");
        li.classList.add("bg-purple-100");
    }
    savedata();
    updateCount();
}
function deleteTask(btn) {
    btn.parentElement.remove();

    savedata();
    updateCount();
}
function savedata() {
    localStorage.setItem("Data", taskList.innerHTML);

}
function showdata() {
    let data = localStorage.getItem("Data");
    if (data != null) {
        taskList.innerHTML = data;
    }
    updateCount();
}
function updateCount() {

    let total = taskList.children.length;
    let completed = taskList.querySelectorAll("input:checked").length;
    let pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
}
showdata();