const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET") {
    res.end(JSON.stringify({ message: "GET - Welcome to my API" }));
  } else if (req.method === "POST") {
    res.end(JSON.stringify({ message: "POST - tambah user baru" }));
  } else if (req.method === "PUT") {
    res.end(JSON.stringify({ message: "PUT - update user" }));
  } else if (req.method === "DELETE") {
    res.end(JSON.stringify({ message: "DELETE - hapus user" }));
  } else {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: "Method not allowed" }));
  }
});

server.listen(3000, () =>
  console.log("Server running at http://localhost:3000")
);
