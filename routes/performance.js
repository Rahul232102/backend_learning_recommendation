import express from "express";
import { addPerformance, getPerformance } from "../controllers/performanceController.js";

const router = express.Router();

router.post("/", addPerformance);
router.get("/", getPerformance);

export default router;