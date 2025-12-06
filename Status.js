const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/users" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify([{ id: 1, name: "Riski" }]));
  } else if (req.url === "/users" && req.method === "POST") {
    res.statusCode = 201;
    res.end(JSON.stringify({ message: "User berhasil dibuat!" }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Route tidak ditemukan!" }));
  }
});

server.listen(3000, () => console.log("Server ready at http://localhost:3000"));
