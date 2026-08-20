import { config } from "dotenv";
import express from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/config";
import { authMiddleware } from "../middleware/authMiddleware";
import { userModel } from "../models/userModel";
import { projectModel } from "./../models/projectModel";
import projectRouter from "./projectRoute";
config();

const router = express.Router();

router.use("/project", authMiddleware, projectRouter);

router.post("/signup", async (req, res) => {
  try {
    const { username, password, projectName = null } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "username and password are required." });
    }

    const isUserExist = await userModel.findOne({ username });

    if (isUserExist) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const newUser = await userModel.create({ username, password });

    if (projectName) {
      const newProject = await projectModel.create({
        projectName,
        owner: newUser._id,
      });

      await userModel.findByIdAndUpdate(newUser._id, {
        ...newUser,
        projects: [...projects, newProject._id],
      });
    }

    res.status(201).json({ message: "User Created Successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ error: error.message || "Something went Wrong" });
  }
});

router.post("/signin", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "username and password are required." });
    }

    const UserExist = await userModel.findOne({ username });
    if (!UserExist) {
      return res.status(400).json({ message: "Username does not exists" });
    }

    const token = jwt.sign(UserExist, JWT_SECRET);

    res.cookie(token, token, {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: true,
    });

    res.status(200).json({ message: "Login successfull" });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went Wrong" });
  }
});

export default router;
