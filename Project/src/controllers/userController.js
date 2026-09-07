import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { projectModel } from "../models/projectModel.js";
import { userModel } from "../models/userModel.js";
import {
  JWT_SECRET,
  mailPass,
  mailUser,
  SALT_ROUNDS,
} from "./../config/config.js";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: mailUser,
    pass: mailPass,
  },
});

async function sendEmail(toEmail, subject, message, res) {
  if (!toEmail || !subject || !message) {
    return res
      .status(400)
      .json({ message: "email, subject and message are required." });
  }

  try {
    const info = await transporter.sendMail({
      from: `"My App" <${mailUser}>`,
      to: toEmail,
      subject,
      html: message,
    });

    return info;
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to dispatch email." });
  }
}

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

async function forgotPassword(req, res) {
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "No user with that email" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);
    const hashedOtp = await bcrypt.hash(otp.toString(), SALT_ROUNDS);

    user.resetPasswordOtp = hashedOtp;
    user.resetPasswordOtpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    const message = `<h2>Password Reset</h2>
    <p>Your OTP is:</p>
    <h1>${otp}</h1>
    <p>
      <a href="http://localhost:3000/user/reset-password">
        Reset Password
      </a>
    </p>`;

    await sendEmail(user.email, "Password Reset OTP", message, res);

    return res.status(200).json({
      message: "OTP sent to Email. Reset your password using that OTP",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error." });
  }
}

async function resetPassword(req, res) {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res
        .status(400)
        .json({ message: "email, otp and newPassword are required." });
    }

    const user = await userModel
      .findOne({ email })
      .select("+resetPasswordOtp +resetPasswordOtpExpiry");

    if (!user) {
      return res.status(400).json({ message: "No user with that email." });
    }

    if (!user.resetPasswordOtp || !user.resetPasswordOtpExpiry) {
      return res.status(400).json({
        message: "No password reset request found. Please request a new OTP.",
      });
    }

    const isExpired = user.resetPasswordOtpExpiry < Date.now();
    if (isExpired) {
      return res.status(400).json({ message: "OTP expired. Please try again" });
    }

    const isValidOtp = await bcrypt.compare(
      otp.toString(),
      user.resetPasswordOtp,
    );

    if (!isValidOtp) {
      return res.status(400).json({
        message: "Incorrect OTP.",
      });
    }

    const hashedPass = await bcrypt.hash(newPassword, SALT_ROUNDS);

    user.password = hashedPass;
    user.resetPasswordOtp = undefined;
    user.resetPasswordOtpExpiry = undefined;
    await user.save();

    return res
      .status(200)
      .json({ message: "Successfully changed new password" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error." });
  }
}

async function signUp(req, res) {
  try {
    const {
      username,
      password,
      email,
      role = "USER",
      projectName = null,
    } = req.body;

    if (!username || !password || !email) {
      return res
        .status(400)
        .json({ message: "username and password and email are required." });
    }

    const isUserExist = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (isUserExist) {
      return res
        .status(400)
        .json({ message: "Username or email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = await userModel.create({
      username,
      email,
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

    return res.status(201).json({ message: "User Created Successfully" });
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

    return res.status(200).json({ message: "Login successfull" });
  } catch (error) {
    return res
      .status(500)
      .json({ error: error.message || "Something went Wrong" });
  }
}

export {
  getUser,
  signIn,
  signUp,
  updateUsername,
  forgotPassword,
  resetPassword,
};
