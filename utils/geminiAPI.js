import axios from "axios";

export const generateQuiz = async (topic, numberOfQuestions) => {
  try {
    // Replace this URL with Gemini's real endpoint
    const response = await axios.post(
      "https://api.gemini.com/v1/generate-quiz",
      { topic, num_questions: numberOfQuestions },
      { headers: { Authorization: `Bearer ${process.env.GEMINI_API_KEY}` } }
    );

    // Example expected response: { questions: [ { question, options, correctAnswer } ] }
    if (response.data?.questions && response.data.questions.length) {
      return response.data.questions;
    } else {
      throw new Error("No questions returned from Gemini API");
    }
  } catch (error) {
    console.error("Gemini API error:", error.message);

    // Fallback dummy quiz
    const dummyQuestions = [];
    for (let i = 1; i <= numberOfQuestions; i++) {
      dummyQuestions.push({
        question: `${topic} Question ${i}?`,
        options: ["A", "B", "C", "D"],
        correctAnswer: "A",
      });
    }
    return dummyQuestions;
  }
};