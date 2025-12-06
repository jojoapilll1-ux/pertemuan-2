const url = require("url");
const http = require("http");

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  console.log(parsed.query);

  res.end("Query diterima");
});

server.listen(3000, () => console.log("Server at http://localhost:3000"));