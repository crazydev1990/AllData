
const express = require("express");
const cors = require("cors");
const path = require("path");

const taskRoutes = require("./routers/taskRoutes");
const authRoutes = require("./routers/userRoutes");
//const authRoutes = require("./routers/authRoutes");
const error = require("./middlewares/error");


const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// IMAGE ACCESS
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// HOME API
app.get("/", (req, res) => {
  res.json({
    message: "Task Management API Running"
  });
});

// TASK ROUTES
app.use("/api/task", taskRoutes);
app.use("/api/user/auth",authRoutes);
// ERROR HANDLING
app.use(error);

module.exports = app;
