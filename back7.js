const express = require('express');
const app = express();

// 🔹 Built-in middleware (to read JSON body)
app.use(express.json());

// 🔹 Custom Middleware
app.use((req, res, next) => {
  console.log("Request received at:", new Date());
  next(); // move to next middleware or route
});

// 🔹 Route Handler
app.post('/user', (req, res) => {
  const { username } = req.body;
  res.send(`User ${username} received successfully`);
});

// 🔹 Server start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
