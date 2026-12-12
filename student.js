const login = (req, res, next) => {
  console.log("Welcome dear user");
  next();
};

app.use(login);

app.listen(4000, () => {
  console.log("Server is running on port 4000");
});

module.exports = login;
