import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  projects: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: "Project",
    default: [],  
  },
});

export const userModel = mongoose.model("User", userSchema);
