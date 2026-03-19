/* ---------- PERFORMANCE VALIDATOR ---------- */

export const validatePerformance = (data) => {

  if (!data) {
    throw new Error("Performance data is required");
  }

  if (!data.student_id || data.student_id.trim() === "") {
    throw new Error("Student ID is required");
  }

  if (!data.course_id || data.course_id.trim() === "") {
    throw new Error("Course ID is required");
  }

  if (data.score === undefined || data.score === null) {
    throw new Error("Score is required");
  }

  if (typeof data.score !== "number") {
    throw new Error("Score must be a number");
  }

  if (data.score < 0 || data.score > 100) {
    throw new Error("Score must be between 0 and 100");
  }

};