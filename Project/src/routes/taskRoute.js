import express from "express";
import mongoose from "mongoose";
import { projectModel } from "../models/projectModel.js";
import { taskModel } from "./../models/taskModel.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const userId = req.userId;
    const projectName = req.params.projectName;

    const project = await projectModel.find({ projectName, owner: userId });

    const tasks = await taskModel.findOne({ projectId: project._id });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message || "Something went wrong" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.userId;
    const projectName = req.params.projectName;

    const project = await projectModel.findOne({ projectName, owner: userId });
    if (!project) {
      return res.status(400).json({
        message: `Project with name '${projectName}' does not exists`,
      });
    }

    const isTaskExists = await taskModel.findOne({ title, description });
    if (isTaskExists) {
      return res.status(400).json({ message: "Task is already added" });
    }

    const newTask = {
      title,
      description,
      completed: false,
      projectId: project._id,
    };

    const task = await taskModel.create(newTask);

    project.tasks.push(task._id);
    await project.save();

    res.status(201).json({ message: `Task added Successfully` });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Something went wrong, While adding new Task.",
    });
  }
});

router.patch("/:taskId", async (req, res) => {
  try {
    const userId = req.userId;
    const { title, description, completed } = req.body;
    const projectName = req.params.projectName;
    const taskId = req.params.taskId;
    if (!mongoose.isValidObjectId(taskId)) {
      return res.status(400).json({ message: "Invalid Task Id" });
    }

    const project = await projectModel.findOne({ projectName, owner: userId });
    if (!project) {
      return res.status(400).json({
        message: `Project with name '${projectName} does not exists'`,
      });
    }

    const updateTask = {};
    if (title !== undefined || title !== null) {
      updateTask.title = title;
    }
    if (description !== undefined || description !== null) {
      updateTask.description = description;
    }
    if (completed !== undefined || completed !== null) {
      updateTask.completed = completed;
    }

    const task = await taskModel.findOneAndUpdate(
      {
        _id: taskId,
        projectId: project._id,
      },
      { $set: updateTask },
      { runValidators: true },
    );
    if (!task) {
      return res.status(400).json({ message: "Task does not exists" });
    }

    res.status(200).json({ message: "Task updated Successfully" });
  } catch (error) {
    res.status(500).json({
      error: error.message || "Something went wrong while updating the task",
    });
  }
});

router.delete("/:taskId", async (req, res) => {
  try {
    const userId = req.userId;
    const { projectName, taskId } = req.params;
    if (!mongoose.isValidObjectId(taskId)) {
      return res.status(400).json({ message: "Invalid task Id" });
    }

    const isUsersProject = await projectModel.findOne({
      projectName,
      owner: userId,
    });
    if (!isUsersProject) {
      return res
        .status(400)
        .json({
          message: `Project with name '${projectName} does not exists'`,
        });
    }

    const task = await taskModel.findOneAndDelete({ projectName, _id: taskId });
    if (!task) {
      return res.status(400).json({ message: "Task deletion Falide" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});

export default router;
