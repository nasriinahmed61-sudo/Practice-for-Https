const express = require("express");
const app = express();
const port = 2000;

app.use(express.json());

let students = [
  { id: 1, name: "nasra mohamed", age: 20 },
  { id: 2, name: "muna mohamed", age: 22 },
  { id: 3, name: "cumar abdirahman sulub", age: 22 },
];

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.json(student);
});

app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1,
    name: req.body.name,
    age: req.body.age,
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    data: newStudent,
  });
});

app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  student.name = req.body.name;
  student.age = req.body.age;

  res.json({
    message: "Student updated successfully",
    data: student,
  });
});

app.patch("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  Object.assign(student, req.body);

  res.json({
    message: "Student partially updated",
    data: student,
  });
});

app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  students = students.filter((s) => s.id !== id);

  res.json({
    message: "Student deleted successfully",
    data: student,
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
