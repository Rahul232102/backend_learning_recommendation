import mongoose from "mongoose";

const performanceSchema = new mongoose.Schema(
  {
    student_id: {
      type: String,
      required: [true, "Student ID is required"],
      trim: true
    },

    course_id: {
      type: String,
      required: [true, "Course ID is required"],
      trim: true
    },

    score: {
      type: Number,
      required: [true, "Score is required"],
      min: [0, "Score cannot be less than 0"],
      max: [100, "Score cannot be greater than 100"]
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Performance = mongoose.model("Performance", performanceSchema);

export default Performance;