const express = require("express");
const routes = express.Router();
const student = require("../middleware/student");
routes.use(student);
