const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../../data/tasks.json");

// Get all tasks
function getTasks() {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, "utf-8", (error, data) => {
      if (error) {
        reject(error);
        return;
      }

      try {
        const tasks = JSON.parse(data);

        resolve(tasks);
      } catch (error) {
        reject(error);
      }
    });
  });
}

// Save tasks
function saveTasks(tasks) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(tasks, null, 2);

    fs.writeFile(filePath, data, (error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

module.exports = {
  getTasks,
  saveTasks,
};
