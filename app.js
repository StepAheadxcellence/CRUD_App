const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();

const studentRoutes = require("./routes/studetRoutes");

const app = express();
app.use(bodyParser.json());

app.use("/students", studentRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});