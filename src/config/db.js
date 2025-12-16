const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`mongodb is connected at ${conn.connection.host}`);
  } catch {
    console.log(`Error: somthing went wrong in the database`);
    process.exit(1);
  }
};

module.exports = connectDB;
