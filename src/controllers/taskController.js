const { getTasks, saveTasks } = require("../utils/taskFile");

const { parseRequestBody } = require("../utils/parseRequestBody");

// get all tasks
async function getAllTasks(req, res) {
  try {
    // Get tasks from file
    const tasks = await getTasks();

    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(JSON.stringify(tasks));
  } catch (error) {
    console.error(error);

    res.writeHead(500, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Failed to get tasks",
      }),
    );
  }
}

// create a new task
async function createTask(req, res) {
  try {
    // Get data from request body
    const taskData = await parseRequestBody(req);

    // Validate title and status
    if (!taskData.title) {
      res.writeHead(400, {
        "Content-Type": "application/json",
      });

      res.end(
        JSON.stringify({
          message: "Title is required",
        }),
      );

      return;
    }

    // Validate status
    if (
      !taskData.status ||
      !["todo", "in-progress", "done"].includes(taskData.status)
    ) {
      res.writeHead(400, {
        "Content-Type": "application/json",
      });

      res.end(
        JSON.stringify({
          message: "Invalid status",
        }),
      );

      return;
    }

    // Get existing tasks
    const tasks = await getTasks();

    // Create new task
    const newTask = {
      id: tasks.length + 1,

      title: taskData.title,

      description: taskData.description || "",

      status: taskData.status,

      createdAt: new Date().toISOString(),

      updatedAt: new Date().toISOString(),
    };

    // Add new task
    tasks.push(newTask);

    // Save tasks
    await saveTasks(tasks);

    res.writeHead(201, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Task created successfully",

        data: newTask,
      }),
    );
  } catch (error) {
    console.error(error);

    res.writeHead(500, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Failed to create task",
      }),
    );
  }
}

// update task status
async function updateTaskStatus(req, res) {
  try {
    // Get task ID from URL
    const taskId = req.url.split("/")[2];

    // Get request body
    const taskData = await parseRequestBody(req);

    // Validate status
    if (
      !taskData.status ||
      !["todo", "in-progress", "done"].includes(taskData.status)
    ) {
      res.writeHead(400, {
        "Content-Type": "application/json",
      });

      res.end(
        JSON.stringify({
          message: "Invalid status",
        }),
      );

      return;
    }

    // Get all tasks
    const tasks = await getTasks();

    // Find task
    const task = tasks.find((task) => task.id === Number(taskId));

    // Task not found
    if (!task) {
      res.writeHead(404, {
        "Content-Type": "application/json",
      });

      res.end(
        JSON.stringify({
          message: "Task not found",
        }),
      );

      return;
    }

    // Update status
    task.status = taskData.status;

    // Update updatedAt
    task.updatedAt = new Date().toISOString();

    // Save tasks
    await saveTasks(tasks);

    // Send response
    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Task status updated successfully",

        data: task,
      }),
    );
  } catch (error) {
    console.error(error);

    res.writeHead(500, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Failed to update task status",
      }),
    );
  }
}

// delete a task
async function deleteTask(req, res) {
  try {
    // Get task ID from URL
    const taskId = Number(req.url.split("/")[2]);

    // Get all tasks
    const tasks = await getTasks();

    // Find task index
    const taskIndex = tasks.findIndex((task) => task.id === taskId);

    // Task not found
    if (taskIndex === -1) {
      res.writeHead(404, {
        "Content-Type": "application/json",
      });

      res.end(
        JSON.stringify({
          message: "Task not found",
        }),
      );

      return;
    }

    // Remove task
    tasks.splice(taskIndex, 1);

    // Save updated tasks
    await saveTasks(tasks);

    // Send response
    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Task deleted successfully",
      }),
    );
  } catch (error) {
    console.error(error);

    res.writeHead(500, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Failed to delete task",
      }),
    );
  }
}

module.exports = {
  getAllTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
};
