process.exit(1);
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const server = http.createServer((req, res) => {
  if (req.url === "/api/info") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ host: os.hostname(), node: process.version, uptime: Math.floor(process.uptime()) }));
  }
  if (req.url === "/health") {
    res.writeHead(200);
    return res.end("ok");
  }
  fs.readFile(path.join(__dirname, "public", "index.html"), (err, data) => {
    if (err) { res.writeHead(500); return res.end("Error"); }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });
});

server.listen(3000, () => console.log("Server running on port 3000"));
