import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  task: { type: String, required: true },
  completed: { type: Boolean, default: false },
  projectId: { type: mongoose.Schema.Types.ObjectId },
});

export const taskModel = mongoose.model("Task", taskSchema);
