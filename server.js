import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

// ✅ ROUTES
import studentRoutes from "./routes/students.js";
import courseRoutes from "./routes/courses.js";
import performanceRoutes from "./routes/performance.js";
import quizRoutes from "./routes/quizzes.js"; // Quiz route

// ✅ MIDDLEWARE
import { errorHandler } from "./middleware/errorHandler.js"; // global error handler

// ---------- LOAD ENV VARIABLES ----------
dotenv.config();

// ---------- CONNECT DATABASE ----------
connectDB();

// ---------- INITIALIZE APP ----------
const app = express();

// ---------- MIDDLEWARE ----------

// Enable CORS for frontend connections
app.use(cors());

// Parse JSON requests (required for Postman / API)
app.use(express.json());

// Parse URL-encoded data (optional, good for forms)
app.use(express.urlencoded({ extended: true }));

// ---------- ROUTES ----------

// Health check
app.get("/", (req, res) => {
  res.status(200).send("🚀 API is running...");
});

// API routes
app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/performance", performanceRoutes);
app.use("/api/quizzes", quizRoutes); // Quiz route

// ---------- 404 HANDLER ----------
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ---------- GLOBAL ERROR HANDLER ----------
app.use(errorHandler);

// ---------- START SERVER ----------
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});