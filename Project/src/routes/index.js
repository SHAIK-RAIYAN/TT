import express from "express";
import userRouter from "./userRoutes";

const router = express.Router();

router.use(cookieParser());

router.use("/user", userRouter);

export default router;
