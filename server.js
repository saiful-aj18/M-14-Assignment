const express = require("express");
const cookieParser = require("cookie-parser");

const logger = require("./middlewares/logger");
const getUser = require("./controllers/userController");

const app = express();
const PORT = 4000;

app.use(logger);
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to my Express Server"
  });
});

app.get("/user", getUser);

app.get("/login", (req, res) => {
  res.cookie("user", "john");

  res.json({
    success: true,
    message: "Cookie Set Successfully"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

