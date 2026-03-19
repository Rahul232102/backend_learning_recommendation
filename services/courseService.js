import Course from "../models/Course.js";

/* ---------- CREATE COURSE ---------- */

export const createCourse = async (data) => {
  try {

    const course = await Course.create(data);

    return course;

  } catch (error) {
    throw new Error(error.message);
  }
};


/* ---------- GET ALL COURSES ---------- */

export const getAllCourses = async () => {
  try {

    const courses = await Course
      .find()
      .sort({ createdAt: -1 });

    return courses;

  } catch (error) {
    throw new Error(error.message);
  }
};