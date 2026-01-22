const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Route & Endpoint (GET)
app.get('/', (req, res) => {
  res.send('Welcome to Home Page');
});

// Route & Endpoint (GET)
app.get('/users', (req, res) => {
  res.json({ message: 'User list fetched successfully' });
});

// Route & Endpoint (POST)
app.post('/users', (req, res) => {
  const user = req.body;
  res.json({
    message: 'User added successfully',
    data: user
  });
});

// Server start
app.listen(3000, () => {
  console.log('Server running on port 3000');
});
