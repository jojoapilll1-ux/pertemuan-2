const http = require("http");

//const server = http.createServer((req, res) => {
//res.writeHead(200, { "Content-Type": "text/plain" });
//res.end("Hello from server!");
//});

//server.listen(3000, () => {
//console.log("Server berjalan di http://localhost:3000");
//});

const server = http.createServer((req, res) => {
  console.log("Method:", req.method);
  console.log("URL:", req.url);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Welcome To my API" }));
});

server.listen(4000, () => {
  console.log("Server berjalan di http://localhost:4000");
});
