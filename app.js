const http = require('http');
http.createServer((req, res) => {
  res.end('Hello from CI/CD lab!');
}).listen(3000);
