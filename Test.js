const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const data = JSON.parse(body);
      res.end(JSON.stringify({ received: data, message: "Data diterima!" }));
    });
  } else {
    res.end(JSON.stringify({ info: "Gunakan POST untuk mengirim data" }));
  }
});

server.listen(3000, () => console.log("Server running..."));