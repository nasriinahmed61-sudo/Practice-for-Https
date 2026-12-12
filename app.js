const express = require("express");
const mongoose = require("mongoose");

const app = express();
const port = 3000;

app.use(express.json());

//  Connect MongoDB
mongoose
  .connect("mongodb://localhost:27017/Nasrin")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("MongoDB Error:", err);
  });

//  Create Course Model
const courseSchema = new mongoose.Schema({
  title: String,
  instructor: String,
  duration: String,
});

//  POST - Create Course
app.post("/courses", async (req, res) => {
  const newCourse = await course.create(req.body);

  res.json({
    message: "Course created successfully",
    course: newCourse,
  });
});
// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to Course  Management API");
});

//  GET - Read All Courses
app.get("/courses", async (req, res) => {
  const courses = await course.find();

  res.json(courses);
});

// Start Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
