document.addEventListener("DOMContentLoaded", () => {
  loadTasks();

  // Inisialisasi Mode Pink
  const ispink = localStorage.getItem("{ModePink}") === "true";
  document.body.classList.toggle("pink", ispink);

  // Tombol Mode Pink
  const toggleModeBtn = document.getElementById("toggleMode");
  if (toggleModeBtn) {
    toggleModeBtn.onclick = function () {
      document.body.classList.toggle("pink");
      const isPink = document.body.classList.contains("pink");
      localStorage.setItem("ModePink", ispink);
    };
  }
});

function getTasksFromStorage() {
  const tasks = localStorage.getItem("tasks");
  return tasks ? JSON.parse(tasks) : [];
}

function saveTasksToStorage(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Tolong Beritahu Saya!");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  const tasks = getTasksFromStorage();
  tasks.push(task);
  saveTasksToStorage(tasks);

  addTaskToDOM(task);
  taskInput.value = "";
}

function addTaskToDOM(task) {
  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");
  li.setAttribute("data-id", task.id);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.onchange = function () {
    toggleTaskCompleted(task.id, checkbox.checked);
  };

  const span = document.createElement("span");
  span.textContent = task.text;
  if (task.completed) span.classList.add("completed");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Hapus";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function () {
    removeTask(task.id);
  };

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

function loadTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = ""; // Clear list first
  const tasks = getTasksFromStorage();
  tasks.forEach(addTaskToDOM);
}

function toggleTaskCompleted(taskId, isCompleted) {
  const tasks = getTasksFromStorage();
  const updatedTasks = tasks.map((task) => {
    if (task.id === taskId) {
      task.completed = isCompleted;
    }
    return task;
  });
  saveTasksToStorage(updatedTasks);
  loadTasks(); // Refresh DOM
}

function removeTask(taskId) {
  const tasks = getTasksFromStorage();
  const updatedTasks = tasks.filter((task) => task.id !== taskId);
  saveTasksToStorage(updatedTasks);
  loadTasks();
}
