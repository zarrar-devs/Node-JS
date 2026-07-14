const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB() {
  const uri = process.env.MONGODB_URI;

  try {
    await mongoose.connect(uri);
    console.log("DB CONNECTED.");
  } catch (error) {
    console.error(`CONNECT DB ERROR: ${error}`);
    throw error;
  }
}

module.exports = connectDB;
