const express = require('express');
const app = express();

// Middleware to read JSON body
app.use(express.json());

// 🔹 Handle Query Parameters
// Example: http://localhost:3000/query?name=Alina&age=20
app.get('/query', (req, res) => {
  const name = req.query.name;
  const age = req.query.age;

  res.send(`Name: ${name}, Age: ${age}`);
});

// 🔹 Handle Headers
app.get('/headers', (req, res) => {
  const userAgent = req.headers['user-agent'];
  res.send(`User-Agent: ${userAgent}`);
});

// 🔹 Handle Request Body
app.post('/body', (req, res) => {
  const { username, password } = req.body;

  res.json({
    message: 'Data received successfully',
    username: username
  });
});

// Server start
app.listen(3000, () => {
  console.log('Server running on port 3000');
});
