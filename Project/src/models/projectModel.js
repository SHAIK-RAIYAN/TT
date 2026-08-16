import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  projectName: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tasks: { type: [mongoose.Schema.Types.ObjectId], ref: "Task", default: [] },
});

export const projectModel = mongoose.model("Project", projectSchema);
