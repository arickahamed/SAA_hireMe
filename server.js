const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");

const app = express();

app.use(express.json());
dotenv.config();
connectDB();

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/", (req, res) => res.send("app is running successfully"));
