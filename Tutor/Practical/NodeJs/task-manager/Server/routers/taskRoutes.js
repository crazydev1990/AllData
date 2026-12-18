
const router = require("express").Router();

const {
  createTask,
  getTasks,
  getTask,
  editTask,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const upload = require("../middlewares/upload");
const authMiddleware = require("../middlewares/authMiddleware");

// Authentication
router.use(authMiddleware);

// TASK ROUTES
router.post("/create", upload.single("image"), createTask);
router.get("/", getTasks);
router.get("/edit/:id", editTask);
router.put("/update/:id", upload.single("image"), updateTask);
router.delete("/delete/:id", deleteTask);
router.get("/:id", getTask);

module.exports = router;
