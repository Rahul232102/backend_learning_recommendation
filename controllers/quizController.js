import Quiz from '../models/Quiz.js';
import { generateQuiz } from "../utils/geminiAPI.js";

// Generate a quiz in real-time
export const createQuiz = async (req, res) => {
  const { topic, numberOfQuestions, title, difficulty } = req.body;

  try {
    const questions = await generateQuiz(topic, numberOfQuestions);

    const newQuiz = await Quiz.create({ title, questions, difficulty: difficulty || "easy" });

    res.status(201).json({ success: true, quiz: newQuiz });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all quizzes
export const getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.status(200).json({ success: true, quizzes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get quiz by ID
export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ success: false, message: "Quiz not found" });
    res.status(200).json({ success: true, quiz });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Submit answers
export const submitQuiz = async (req, res) => {
  const { answers } = req.body; // array of answers in order
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ success: false, message: "Quiz not found" });

    let score = 0;
    quiz.questions.forEach((q, index) => {
      if (answers[index] && answers[index] === q.correctAnswer) score++;
    });

    res.status(200).json({ success: true, total: quiz.questions.length, score });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};