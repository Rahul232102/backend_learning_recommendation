import Student from "../models/Student.js";

/* ---------- CREATE STUDENT ---------- */

export const createStudent = async (data) => {
  try {

    const student = await Student.create(data);

    return student;

  } catch (error) {

    throw new Error(error.message);

  }
};


/* ---------- GET ALL STUDENTS ---------- */

export const getAllStudents = async () => {
  try {

    const students = await Student
      .find()
      .sort({ createdAt: -1 });

    return students;

  } catch (error) {

    throw new Error(error.message);

  }
};