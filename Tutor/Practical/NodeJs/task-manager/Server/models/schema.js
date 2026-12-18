
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed"],
    default: "Pending"
  },

  priority: {
    type: String,
    enum: ["Low", "Medium", "High"],
    default: "Medium"
  },

  dueDate: {
    type: Date
  },

  image: {
    type: String
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "auth",
    required: true
  }

}, {
  timestamps: true
});

module.exports = taskSchema;
