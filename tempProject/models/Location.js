// import "dotenv/config";
import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  address: String,
  state: String,
  city: String,
  pincode: Number,
});

const locationModel = mongoose.model("location", locationSchema);

export { locationModel };
