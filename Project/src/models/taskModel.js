import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    completed: { type: Boolean, default: false },
    projectId: { type: mongoose.Schema.Types.ObjectId },
  },
  { timestamps: true },
);

export const taskModel = mongoose.model("Task", taskSchema);
