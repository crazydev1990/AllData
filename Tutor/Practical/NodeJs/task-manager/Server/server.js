require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
//const PORT = 3000;
const hostName="127.0.0.1";
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT,hostName, () => {
      console.log("Server running on port " + PORT);
    });
  } catch (error) {
    console.log(error.message);
  }
};
startServer();
