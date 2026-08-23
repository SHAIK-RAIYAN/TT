import express from "express";
import userRouter from "./userRoutes.js";
import cookieParser from "cookie-parser";
import { auditMiddleware } from "../middleware/auditMiddleware.js";

const router = express.Router();

router.use(cookieParser());

router.use(auditMiddleware);

router.use("/user", userRouter);

export default router;
