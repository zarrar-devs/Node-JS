import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config()

export const connectDB = async () => {
  const db_uri: string = process.env.MONGODB_URI!;

  try {
    await mongoose.connect(db_uri);

    console.log("DB CONNECTED.");
  } catch (error) {
    console.log(`DB CONNECT ERROR: ${error}`);
    process.exit(1);
  }
};
