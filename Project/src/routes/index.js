import express from "express";
import userRouter from "./userRoutes.js";
import cookieParser from "cookie-parser";

const router = express.Router();

router.use(cookieParser());

router.use("/user", userRouter);

export default router;
