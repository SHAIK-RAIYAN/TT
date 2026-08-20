import { config } from "dotenv";
import express from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/config.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { userModel } from "../models/userModel.js";
import { projectModel } from "./../models/projectModel.js";
import projectRouter from "./projectRoute.js";
config();

const router = express.Router();

router.use("/project", authMiddleware, projectRouter);

router.get("/", authMiddleware, async (req, res) => {
  try {
    const user = await userModel.findById(req.userId);
    return res.status(200).json({ user });
  } catch (error) {
    res
      .status(500)
      .json({ error: error.message || "Error fetching user details" });
  }
});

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
        $push: {
          projects: newProject._id,
        },
      });
      return res
        .status(201)
        .json({ message: "User registered and project initialized" });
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

    if (password !== UserExist.password) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    const token = jwt.sign(
      { _id: UserExist._id, username: UserExist.username },
      JWT_SECRET,
    );

    res.cookie("token", token, {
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
