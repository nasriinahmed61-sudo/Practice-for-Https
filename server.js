const express = require("express");
const app = express();

app.use(express.json());

const login = (req, res, next) => {
  console.log("Welcome dear user");
  next();
};

app.use(login);

const balance = [{ balance: "Your balance is 400.000" }];

app.get("/", (req, res) => {
  res.send("Welcome Zaad Service");
});

app.get("/balance", (req, res) => {
  res.send(balance);
});

app.post("/balance", (req, res) => {
  res.send({ message: "Hadhagagu kuguma filna" });
});

app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
