const express = require("express");
const app = express();

app.use(express.json());

// GET request
app.get("/api", (req, res) => {
  res.status(200).json({ message: "API working successfully" });
});

// POST request
app.post("/api", (req, res) => {
  res.status(201).json({ message: "Data received" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
