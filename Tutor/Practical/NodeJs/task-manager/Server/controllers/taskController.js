
const Task = require("../models/taskModel");

// CREATE TASK
const createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      image: req.file ? req.file.filename : "",
      user: req.user.id
    });

    res.status(201).json({
      message: "Task created successfully",
      data: task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET ALL TASKS
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id
    });

    res.status(200).json({
      message: "Tasks fetched successfully",
      data: tasks
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET SINGLE TASK
const getTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task fetched successfully",
      data: task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// EDIT TASK - GET OLD DATA BY ID
const editTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task data fetched successfully",
      data: task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// UPDATE TASK - SAVE CHANGED DATA
const updateTask = async (req, res) => {
  try {
    const data = {
      ...req.body
    };

    // User field ને request bodyથી બદલવા દેવાનું નથી
    delete data.user;

    if (req.file) {
      data.image = req.file.filename;
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      data,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task updated successfully",
      data: task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// DELETE TASK
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// NAMED EXPORT
module.exports = {
  createTask,
  getTasks,
  getTask,
  editTask,
  updateTask,
  deleteTask
};
