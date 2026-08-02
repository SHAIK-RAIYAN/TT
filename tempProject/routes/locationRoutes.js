import express from "express";
import { createLocation, getLocation } from "../controllers/locationController.js";

const router = express.Router();

router.get("/", getLocation);
router.post("/", createLocation);

export default router;
