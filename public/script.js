const taskForm = document.getElementById("taskForm");

const todoTasks = document.getElementById("todoTasks");

const inProgressTasks = document.getElementById("inProgressTasks");

const doneTasks = document.getElementById("doneTasks");

// Get all tasks
async function getTasks() {
  const response = await fetch("/tasks");

  const tasks = await response.json();

  displayTasks(tasks);
}

// Display tasks
function displayTasks(tasks) {
  todoTasks.innerHTML = "";

  inProgressTasks.innerHTML = "";

  doneTasks.innerHTML = "";

  tasks.forEach(function (task) {
    const taskElement = document.createElement("div");

    taskElement.innerHTML = `
            <h4>
               <label>
                    Title:
                </label>
                ${task.title}
            </h4>

            <p>
                <label>
                    Description:
                </label>
                ${task.description}
            </p>

            <p>
                <label>
                    Current Status:
                </label>
                    
                ${task.status}
            </p>


            <label>
                Change Status:
            </label>


            <select
                onchange="updateTaskStatus(
                    '${task.id}',
                    this.value
                )"
            >

                <option
                    value="todo"
                    ${task.status === "todo" ? "selected" : ""}
                >
                    Todo
                </option>


                <option
                    value="in-progress"
                    ${task.status === "in-progress" ? "selected" : ""}
                >
                    In Progress
                </option>


                <option
                    value="done"
                    ${task.status === "done" ? "selected" : ""}
                >
                    Done
                </option>

            </select>


            <br>
            <br>


            <button
                onclick="deleteTask('${task.id}')"
            >
                Delete
            </button>

            <hr>

        `;

    // Todo
    if (task.status === "todo") {
      todoTasks.appendChild(taskElement);
    }

    // In Progress
    else if (task.status === "in-progress") {
      inProgressTasks.appendChild(taskElement);
    }

    // Done
    else if (task.status === "done") {
      doneTasks.appendChild(taskElement);
    }
  });
}

// Create task
taskForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value;

  const description = document.getElementById("description").value;

  const status = document.getElementById("status").value;

  const response = await fetch("/tasks", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      title: title,

      description: description,

      status: status,
    }),
  });

  const result = await response.json();

  alert(result.message);

  taskForm.reset();

  // Reload tasks
  getTasks();
});

// Update task status
async function updateTaskStatus(taskId, newStatus) {
  const response = await fetch(`/tasks/${taskId}/status`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      status: newStatus,
    }),
  });

  const result = await response.json();

  alert(result.message);

  // Reload tasks
  getTasks();
}

// Delete task
async function deleteTask(taskId) {
  const confirmDelete = confirm("Are you sure you want to delete this task?");

  if (!confirmDelete) {
    return;
  }

  const response = await fetch(`/tasks/${taskId}`, {
    method: "POST",
  });

  const result = await response.json();

  alert(result.message);

  getTasks();
}

// Load tasks when page opens
getTasks();
