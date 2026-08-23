import { config } from "dotenv";
import express from "express";
import {
  getUser,
  signIn,
  signUp,
  updateUsername,
} from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import projectRouter from "./projectRoute.js";

config();

const router = express.Router();

router.use("/project", authMiddleware, projectRouter);

router.get("/", authMiddleware, getUser);
router.patch("/username", authMiddleware, updateUsername);

router.post("/signup", signUp);
router.post("/signin", signIn);

export default router;
