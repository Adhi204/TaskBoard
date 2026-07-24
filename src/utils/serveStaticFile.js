const fs = require("fs");
const path = require("path");

function serveStaticFile(req, res) {
  let filePath;
  let contentType;

  // Serve index.html
  if (req.method === "GET" && req.url === "/") {
    filePath = path.join(__dirname, "../../public/index.html");

    contentType = "text/html";
  }

  // Serve CSS
  else if (req.method === "GET" && req.url === "/style.css") {
    filePath = path.join(__dirname, "../../public/style.css");

    contentType = "text/css";
  }

  // Serve JavaScript
  else if (req.method === "GET" && req.url === "/script.js") {
    filePath = path.join(__dirname, "../../public/script.js");

    contentType = "application/javascript";
  }

  // Not a static file
  else {
    return false;
  }

  // Read file
  fs.readFile(filePath, (error, content) => {
    if (error) {
      console.error(error);

      res.writeHead(500, {
        "Content-Type": "text/plain",
      });

      res.end("Error loading file");

      return;
    }

    res.writeHead(200, {
      "Content-Type": contentType,
    });

    res.end(content);
  });

  return true;
}

module.exports = {
  serveStaticFile,
};
