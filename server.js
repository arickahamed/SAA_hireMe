const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const userRoute = require("./src/users/users.route");
const paymentRoute = require("./src/payment/payment.route");
const applyRoute = require("./src/apply/apply.route");
const adminRoute = require("./src/admin/admin.route");
const jobRoute = require("./src/jobs/jobs.route");

const app = express();

app.use(express.json());
dotenv.config();
connectDB();

const PORT = process.env.PORT || 5050;

app.use("api/v1/user", userRoute);
app.use("api/v1/payment", paymentRoute);
app.use("api/v1/apply", applyRoute);
app.use("api/v1/admin", adminRoute);
app.use("api/v1/job", jobRoute);
app.use("/uploads", express.static("uploads"));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/", (req, res) => res.send("app is running successfully"));
