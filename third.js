const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, this is my basic Node.js server!');
});

server.listen(3000, () => {
  console.log('Server is running on port 3000');
});
