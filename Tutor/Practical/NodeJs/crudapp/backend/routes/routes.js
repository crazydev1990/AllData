const express = require("express");
const multer = require("multer");
const upload = require("../middlewares/upload");

const route = express.Router();

const {
  getuser,
  createUser,
  getSingleUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

//const upload = multer({ dest: "uploads/" });

// GET - All Users
route.get("/list", getuser);

// POST - Create User
route.post("/create", upload.single("profilePic"), createUser);

// GET - Single User
route.get("/:id", getSingleUser);

// PUT - Update User
route.put("/:id", upload.single("profilePic"), updateUser);

// DELETE - Delete User
route.delete("/:id", deleteUser);

module.exports = route;
