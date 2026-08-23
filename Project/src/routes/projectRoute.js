import express from "express";
import {
  addProject,
  deleteProject,
  getProject,
  getUserProjects,
  updateProject,
} from "../controllers/projectController.js";
import { projectMiddleware } from "../middleware/projectMiddleware.js";
import taskRouter from "./taskRoute.js";

const router = express.Router();

router.use("/:projectName/tasks", projectMiddleware, taskRouter);

router.get("/", getUserProjects);

router.post("/", addProject);

router.get("/:projectName", projectMiddleware, getProject);

router.patch("/:projectName", projectMiddleware, updateProject);

router.delete("/:projectName", projectMiddleware, deleteProject);

export default router;
