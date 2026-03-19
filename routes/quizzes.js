import express from "express";
import { createQuiz, getQuizzes, getQuizById, submitQuiz } from "../controllers/quizController.js";

const router = express.Router();

// Generate real-time quiz
router.post("/generate", createQuiz);

// Get all quizzes
router.get("/", getQuizzes);

// Get quiz by ID
router.get("/:id", getQuizById);

// Submit answers
router.post("/:id/submit", submitQuiz);

export default router;