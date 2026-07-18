const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB() {
  const MONGODB_URI = process.env.MONGODB_URI;

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("DB CONNECTED.");
  } catch (error) {
    console.log(`DB CONNECTION ERROR: ${error}`);
    throw error;
  }
}

module.exports = connectDB