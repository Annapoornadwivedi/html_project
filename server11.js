const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Database connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((error) => {
    console.log("Database connection failed", error);
  });

// Schema
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

// Model
const Student = mongoose.model("Student", studentSchema);

// API to insert data
app.post("/add-student", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send("Student added successfully");
});

// API to fetch data
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
