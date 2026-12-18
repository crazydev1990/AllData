
const userschema = require("../models/userSchema");

// GET - All Users
const getuser = async (req, res) => {
  const userdata = await userschema.find();
  res.send(userdata);
};

// POST - Create User
const createUser = async (req, res) => {
  const userdata = new userschema({
    ...req.body,
    profilePic: req.file ? req.file.filename : "",
  });

  await userdata.save();

  res.json({
    message: "User Created Successfully",
    user: userdata,
  });
};

// GET - Single User
const getSingleUser = async (req, res) => {
  const userdata = await userschema.findById(req.params.id);
  res.send(userdata);
};

// PUT - Update User

const updateUser = async (req, res) => {
  const data = { ...req.body };

  if (!data.password) {
    delete data.password;
  }

  // Convert hobbies into array
  if (data.hobbies) {
    data.hobbies = JSON.parse(data.hobbies);
  }

  // Update image only when new image is selected
  if (req.file) {
    data.profilePic = req.file.filename;
  }

  const userdata = await userschema.findByIdAndUpdate(
    req.params.id,
    data,
    { new: true }
  );

  res.json({
    message: "User Updated Successfully",
    user: userdata,
  });
};

// DELETE - Delete User
const deleteUser = async (req, res) => {
  const userdata = await userschema.findByIdAndDelete(req.params.id);

  res.json({
    message: "User Deleted Successfully",
    user: userdata,
  });
};

module.exports = {
  getuser,
  createUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
