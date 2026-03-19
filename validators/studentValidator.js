/* ---------- STUDENT VALIDATOR ---------- */

export const validateStudent = (data) => {

  if (!data) {
    throw new Error("Student data is required");
  }

  if (!data.student_id || data.student_id.trim() === "") {
    throw new Error("Student ID is required");
  }

  if (!data.name || data.name.trim() === "") {
    throw new Error("Student name is required");
  }

  if (!data.level || !["school", "college"].includes(data.level)) {
    throw new Error("Level must be 'school' or 'college'");
  }

  if (!data.class_year || data.class_year.trim() === "") {
    throw new Error("Class or year is required");
  }

  if (
    !data.stream ||
    !["science", "commerce", "arts", "engineering"].includes(data.stream)
  ) {
    throw new Error(
      "Stream must be science, commerce, arts, or engineering"
    );
  }

  if (!data.goal || data.goal.trim() === "") {
    throw new Error("Student goal is required");
  }

};