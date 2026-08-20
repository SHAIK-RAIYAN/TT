import express from "express";
import { userModel } from "../models/userModel";
import { projectModel } from "./../models/projectModel";
import taskRouter from "./taskRoute";

const router = express.Router();

router.use("/:projectName/tasks", taskRouter);

router.get("/", async (req, res) => {
  try {
    const userId = req.userId;
    const user = await userModel.findById(userId);

    const projects = await projectModel.find({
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

    const projectExists = await projectModel.find({ projectName });
    if (projectExists) {
      return res.status(400).json({
        message: `Project with name '${projectExists.projectName}' already exists`,
      });
    }

    const newProject = await projectModel.create({
      projectName,
      owner: userId,
    });

    const user = await userModel.findById(userId);
    user.projects.push(newProject._id);
    await user.save();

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

    const project = await projectModel.findOne({ projectName });
    if (!project) {
      return res
        .status(400)
        .json({ message: `Project with name '${projectName}'not found.` });
    }

    const user = await userModel.findById(userId);

    const isUserProject = user.projects.find((pid) => pid === project._id);
    if (!isUserProject) {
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

    const project = await projectModel.findOne({ projectName });
    if (!project) {
      return res
        .status(400)
        .json({ message: `Project with name '${projectName}'not found.` });
    }

    const user = await userModel.findById(userId);

    const isUserProject = user.projects.find((pid) => pid.equals(project._id));
    if (!isUserProject) {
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

    const project = await projectModel.findOne({ projectName });
    if (!project) {
      return res
        .status(400)
        .json({ message: `Project with name '${projectName}' not found.` });
    }

    const user = await userModel.findById(userId);

    const isUserProject = user.projects.find((pid) => pid.equals(project._id));
    if (!isUserProject) {
      return res
        .status(400)
        .json({ message: `Project with name '${projectName}' not found.` });
    }

    await projectModel.deleteOne(project._id);
  } catch (error) {
    res.status(500).json({
      error: error.message || "Something Went Wrong While deleting Project ",
    });
  }
});

export default router;
