const express = require("express");

const dotenv = require("dotenv").config();
const color = require("colors");
const taskRoutes = require("./Routes/TaskRoutes");
const userRoutes = require("./Routes/UserRoutes");
const bodyParser = require("body-parser");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();
const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use("/api/Task", taskRoutes);
app.use("/api/User", userRoutes);

const Port = process.env.Port;

app.listen(Port, () => console.log(`Server running on port ${Port}`));
