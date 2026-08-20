import express from "express";
import { userModel } from "../models/userModel.js";
import { projectModel } from "./../models/projectModel.js";
import { taskModel } from "./../models/taskModel";
import taskRouter from "./taskRoute.js";

const router = express.Router();

router.use("/:projectName/tasks", taskRouter);

router.get("/", async (req, res) => {
  try {
    const userId = req.userId;
    const user = await userModel.findById(userId);

    const projects = await projectModel.findOne({
      _id: { $in: user.projects },
    });

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message || "Something went wrong" });
  }
});

router.post("/", async (req, res) => {
  try {
    const userId = req.userId;

    const { projectName } = req.body;
    if (!projectName) {
      return res.status(400).json({ message: "Project name is Required" });
    }

    const projectExists = await projectModel.findOne({ projectName });
    if (projectExists) {
      return res.status(400).json({
        message: `Project with name '${projectExists.projectName}' already exists`,
      });
    }

    const newProject = await projectModel.create({
      projectName,
      owner: userId,
    });

    await userModel.findByIdAndUpdate(userId, {
      $push: {
        projects: newProject._id,
      },
    });

    return res.status(201).json({ message: "Project created Successfully" });
  } catch (error) {
    res.status(500).json({
      error:
        error.message || "Something went wrong, when creating the Project.",
    });
  }
});

router.get("/:projectName", async (req, res) => {
  try {
    const userId = req.userId;
    const projectName = req.params.projectName;

    const project = await projectModel.findOne({ projectName, owner: userId });
    if (!project) {
      return res
        .status(400)
        .json({ message: `Project with name '${projectName}'not found.` });
    }

    return res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});

router.patch("/:projectName", async (req, res) => {
  try {
    const userId = req.userId;
    const projectName = req.params.projectName;
    const newProjectName = req.body.projectName;

    const project = await projectModel.findOne({ projectName, owner: userId });
    if (!project) {
      return res
        .status(400)
        .json({ message: `Project with name '${projectName}'not found.` });
    }

    await project.updateOne(
      { projectName: newProjectName },
      { runValidators: true },
    );

    return res
      .status(200)
      .json({ message: "Project name updated Successfully" });
  } catch (error) {
    res.status(500).json({
      error:
        error.message || "Something went wrong, while updating project name.",
    });
  }
});

router.delete("/:projectName", async (req, res) => {
  try {
    const userId = req.userId;
    const projectName = req.params.projectName;

    const project = await projectModel.findOne({ projectName, owner: userId });
    if (!project) {
      return res
        .status(400)
        .json({ message: `Project with name '${projectName}' not found.` });
    }

    await userModel.findByIdAndUpdate(userId, {
      $pull: {
        projects: project._id,
      },
    });
    await taskModel.deleteMany({ projectId: project._id });
    await projectModel.deleteOne(project._id);
    res.status(200).json({ message: "Project deleted Successfully" });
  } catch (error) {
    res.status(500).json({
      error: error.message || "Something Went Wrong While deleting Project ",
    });
  }
});

export default router;
