const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterSelect = document.getElementById("filterSelect");
const searchInput = document.getElementById("searchInput");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  const filter = filterSelect.value;
  const search = searchInput.value.toLowerCase();

  let filteredTasks = tasks.filter(task => {
    const matchesSearch = task.text.toLowerCase().includes(search);

    if (filter === "completed") {
      return task.completed && matchesSearch;
    }

    if (filter === "pending") {
      return !task.completed && matchesSearch;
    }

    return matchesSearch;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${task.text}</span>

      <div class="actions">
        <button onclick="toggleTask(${index})">
          ${task.completed ? "Undo" : "Done"}
        </button>

        <button onclick="deleteTask(${index})">
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push({
    text,
    completed: false
  });

  saveTasks();
  renderTasks();

  taskInput.value = "";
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

addBtn.addEventListener("click", addTask);

filterSelect.addEventListener("change", renderTasks);

searchInput.addEventListener("input", renderTasks);

renderTasks();