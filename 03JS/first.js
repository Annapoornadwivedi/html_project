console.log("Hello! My backend JavaScript setup is working.");
const express = require("express");
const app = express();

app.use(express.json()); // to read JSON data

// GET method
app.get("/users", (req, res) => {
  res.status(200).json({ message: "Users fetched successfully" });
});

// POST method
app.post("/users", (req, res) => {
  res.status(201).json({ message: "User created successfully" });
});

// PUT method
app.put("/users/:id", (req, res) => {
  res.status(200).json({ message: "User updated successfully" });
});

// PATCH method
app.patch("/users/:id", (req, res) => {
  res.status(200).json({ message: "User partially updated" });
});

// DELETE method
app.delete("/users/:id", (req, res) => {
  res.status(200).json({ message: "User deleted successfully" });
});

// Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});

