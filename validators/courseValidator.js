/* ---------- COURSE VALIDATOR ---------- */

export const validateCourse = (data) => {

  if (!data) {
    throw new Error("Course data is required");
  }

  if (!data.course_id || data.course_id.trim() === "") {
    throw new Error("Course ID is required");
  }

  if (!data.title || data.title.trim() === "") {
    throw new Error("Course title is required");
  }

  if (!data.subject || data.subject.trim() === "") {
    throw new Error("Course subject is required");
  }

  if (!data.level || !["school", "college"].includes(data.level)) {
    throw new Error("Level must be 'school' or 'college'");
  }

  if (
    !data.difficulty ||
    !["beginner", "intermediate", "advanced"].includes(data.difficulty)
  ) {
    throw new Error("Difficulty must be beginner, intermediate, or advanced");
  }

};