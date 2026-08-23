import express from "express";
import {
  addNewTask,
  deleteTask,
  getProjectTasks,
  updateTask,
} from "../controllers/taskController.js";

const router = express.Router();

router.get("/", getProjectTasks);

router.post("/", addNewTask);

router.patch("/:taskId", updateTask);

router.delete("/:taskId", deleteTask);

export default router;
