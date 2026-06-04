let tasks = [];

function addTask() {

  const input = document.getElementById("taskInput");

  const taskText = input.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    id: Date.now(),
    name: taskText
  };

  tasks.push(task);

  displayTasks();

  input.value = "";
}

function displayTasks() {

  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach(task => {

    const li = document.createElement("li");

    li.innerHTML = `
      ${task.name}

      <button onclick="editTask(${task.id})">
        Edit
      </button>

      <button onclick="deleteTask(${task.id})">
        Delete
      </button>
    `;

    taskList.appendChild(li);
  });
}

function deleteTask(id) {

  tasks = tasks.filter(task => task.id !== id);

  displayTasks();
}

function editTask(id) {

  const newTask = prompt("Edit Task");

  if (!newTask) return;

  tasks = tasks.map(task => {

    if (task.id === id) {
      task.name = newTask;
    }

    return task;
  });

  displayTasks();
}