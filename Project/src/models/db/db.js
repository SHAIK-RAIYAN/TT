import mongoose from "mongoose";
import { MONGO_URL } from "../../config/config.js";

export default async function connectDB() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to mongoDB");
  } catch (error) {
    console.log("MongoDB connection failed");
    console.log(error.message || error);
  }
}
