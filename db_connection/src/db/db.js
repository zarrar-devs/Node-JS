const mongoose = require("mongoose");
require("dotenv").config();

const uri = process.env.MONGODB_URI;

async function connectDB() {
  try {
    const connection = await mongoose.connect(uri);

    console.log("connected to the DB.");
    return connection;
  } catch (error) {
    console.log(`DB CONNECT ERROR: ${error}`);
    throw error;
  }
}


module.exports = connectDB;
