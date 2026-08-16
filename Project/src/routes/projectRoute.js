import express from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { userModel } from "../models/userModel";
import { projectModel } from "./../models/projectModel";
import taskRouter from "./taskRoute";

const router = express.Router();

router.use("/tasks", taskRouter);

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(400).json({ message: "Invalid User" });
    }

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

    return res.status(201).json({ message: "Project created Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});

router.get("/:projectName", authMiddleware, async (req, res) => {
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

    const isUserProject = user.projects.find((p) => p === project._id);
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

router.patch("/:projectName", authMiddleware, async (req, res) => {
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

    const isUserProject = user.projects.find((p) => p.equals(project._id));
    if (!isUserProject) {
      return res
        .status(400)
        .json({ message: `Project with name '${projectName}'not found.` });
    }

    project.projectName = newProjectName;

    await project.save();

    return res
      .status(200)
      .json({ message: "Project name updated Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});

router.delete("/:projectName", async(req,res)=>{})

export default router;
