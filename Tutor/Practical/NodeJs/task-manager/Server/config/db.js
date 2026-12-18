const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://yashmodi20271990_db_user:9X85N5So7WAmU9Mh@cluster0.hmdgu2g.mongodb.net/todo");
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};
module.exports = connectDB;
