import Student from "../models/Student.js";

// ✅ ADD STUDENT
export const addStudent = async (req, res) => {
  try {

    const student = await Student.create(req.body);

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ✅ GET ALL STUDENTS
export const getStudents = async (req, res) => {
  try {

    const students = await Student.find();

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};