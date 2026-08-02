import express from "express";
import locationRouter from "./locationRoutes.js";

const router = express.Router();

router.use("/location", locationRouter);

export default router;
