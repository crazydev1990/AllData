
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },

  lastName: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
    required: true,
    unique: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
    select: false,
  },

  gender: {
    type: String,
  },

  hobbies: {
    type: [String],
  },

  country: {
    type: String,
  },

  address: {
    type: String,
  },

  profilePic: {
    type: String,
  },

}, 
{ 
    timestamps: true 
});
const User = mongoose.model("User", userSchema);
module.exports = User;
