import mongoose from "mongoose";
import { MONGO_URL } from "../../config/config";

(async function () {
  try {
    await mongoose.connect(MONGO_URL);
  } catch (error) {
    console.log("MongoDB connection failed");
    console.log(error.message || error);
  }
})();
