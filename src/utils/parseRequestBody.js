function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    // Receive data chunks
    req.on("data", (chunk) => {
      body += chunk;
    });

    // All data received
    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        resolve(data);
      } catch (error) {
        reject(error);
      }
    });

    // Request error
    req.on("error", (error) => {
      reject(error);
    });
  });
}

module.exports = {
  parseRequestBody,
};
