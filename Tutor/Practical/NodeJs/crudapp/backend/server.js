// To Start Server Code
const app = require("./app");
const dbConnect = require("./config/db");

const port = 3000;
const hostName = "127.0.0.1";

const startServer = async () => {
  try {
    await dbConnect();

    app.listen(port, hostName, () => {
      console.log(`Server running on http://${hostName}:${port}`);
    });
  } catch (error) {
    console.log("Server Start Failed", error);
  }
};

startServer();
