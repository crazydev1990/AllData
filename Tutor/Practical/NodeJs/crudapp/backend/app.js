const express = require("express");
const cors = require("cors");

const app = express();
const userroute = require("./routes/routes");

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/user", userroute);

module.exports = app;