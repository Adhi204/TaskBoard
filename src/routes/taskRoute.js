const taskController = require("../controllers/taskController");

// Define routes
function handleTaskRoute(req, res) {
  // Handle GET /tasks route
  if (req.method === "GET" && req.url === "/tasks") {
    taskController.getAllTasks(req, res);
    return true;
  }

  // Handle POST /tasks route
  if (req.method === "POST" && req.url === "/tasks") {
    taskController.createTask(req, res);
    return true;
  }

  // Handle PUT /tasks/:id/status route
  if (
    req.method === "POST" &&
    req.url.startsWith("/tasks/") &&
    req.url.endsWith("/status")
  ) {
    taskController.updateTaskStatus(req, res);

    return true;
  }

  // Handle DELETE /tasks/:id route
  if (req.method === "POST" && req.url.startsWith("/tasks/")) {
    taskController.deleteTask(req, res);

    return true;
  }

  return false;
}

module.exports = handleTaskRoute;
