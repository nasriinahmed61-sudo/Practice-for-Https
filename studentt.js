app.post("/stud", async (req, res) => {
  const student = await stud.create(req.body);
  res.json({ student, message: "Student created successfully" });
});

app.get("/stud", async (req, res) => {
  const students = await stud.find();
  res.json(students);
});

app.get("/", (req, res) => {
  res.send("Hello, World!");
});
app.get("/about", (req, res) => {
  res.send("This is the about page.");
});
app.get("/contact", (req, res) => {
  res.send("This is the contact page.");
});
