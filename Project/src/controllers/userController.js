import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { projectModel } from "../models/projectModel.js";
import { userModel } from "../models/userModel.js";
import { JWT_SECRET, SALT_ROUNDS } from "./../config/config.js";

async function getUser(req, res) {
  try {
    const user = await userModel.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.locals.audit = {
      action: "READ",
      resourceId: user._id,
      resourceType: "USER",
      actorId: req.userId,
    };

    return res.status(200).json({ user });
  } catch (error) {
    return res
      .status(500)
      .json({ error: error.message || "Error fetching user details" });
  }
}

async function updateUsername(req, res) {
  try {
    const { newUsername } = req.body;
    const userId = req.userId;

    if (!newUsername || newUsername.trim() === "") {
      return res.status(400).json({ message: "New username is required" });
    }

    const currentUser = await userModel.findById(userId);
    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (currentUser.username === newUsername) {
      return res.status(400).json({
        message: "New username must differ from the current username",
      });
    }

    const usernameExists = await userModel.findOne({ username: newUsername });
    if (usernameExists) {
      return res.status(409).json({ message: "Username is already taken" });
    }

    currentUser.username = newUsername;
    await currentUser.save();

    res.locals.audit = {
      action: "UPDATE",
      resourceId: userId,
      resourceType: "USER",
      actorId: userId,
    };

    return res.status(200).json({
      message: "Username updated successfully",
      username: newUsername,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ error: error.message || "Error updating username" });
  }
}

async function signUp(req, res) {
  try {
    const { username, password, role = "USER", projectName = null } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "username and password are required." });
    }

    const isUserExist = await userModel.findOne({ username });

    if (isUserExist) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = await userModel.create({
      username,
      password: hashedPassword,
      role,
    });

    if (projectName) {
      const newProject = await projectModel.create({
        projectName,
        owner: newUser._id,
        assignedUsers: [],
      });

      res.locals.audit = {
        action: "CREATE",
        resourceId: newProject._id,
        resourceType: "PROJECT",
        actorId: newUser._id,
      };

      return res
        .status(201)
        .json({ message: "User registered and project initialized" });
    }

    res.locals.audit = {
      action: "SIGNUP",
      resourceId: newUser._id,
      resourceType: "USER",
      actorId: newUser._id,
    };

    res.status(201).json({ message: "User Created Successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ error: error.message || "Something went Wrong" });
  }
}

async function signIn(req, res) {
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

    const isPasswordValid = await bcrypt.compare(password, UserExist.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    const token = jwt.sign(
      {
        _id: UserExist._id,
        username: UserExist.username,
        role: UserExist.role,
      },
      JWT_SECRET,
    );

    res.cookie("token", token, {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: true,
    });

    res.locals.audit = {
      action: "SIGNIN",
      resourceId: UserExist._id,
      resourceType: "USER",
      actorId: UserExist._id,
    };

    res.status(200).json({ message: "Login successfull" });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went Wrong" });
  }
}

export { getUser, signIn, signUp, updateUsername };
