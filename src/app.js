const { createServer } = require("http");
const handleTaskRoute = require("./routes/taskRoute");
const { serveStaticFile } = require("./utils/serveStaticFile");

const PORT = 3000;

// Create HTTP server
const server = createServer((req, res) => {
  // Handle task routes
  const taskRouteHandled = handleTaskRoute(req, res);

  if (taskRouteHandled) {
    return;
  }

  const fileServed = serveStaticFile(req, res);

  if (fileServed) {
    return;
  }

  res.writeHead(404, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Route not found",
    }),
  );
});

// function to start the server
async function startServer() {
  try {
    server.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
    process.exit(1);
  }
}

// Start the server
startServer();
