import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    course_id: {
      type: String,
      required: [true, "Course ID is required"],
      unique: true,
      trim: true,
      uppercase: true
    },

    title: {
      type: String,
      required: [true, "Course title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"]
    },

    subject: {
      type: String,
      required: [true, "Course subject is required"],
      trim: true
    },

    level: {
      type: String,
      required: [true, "Course level is required"],
      enum: {
        values: ["school", "college"],
        message: "Level must be either 'school' or 'college'"
      }
    },

    difficulty: {
      type: String,
      required: [true, "Course difficulty is required"],
      enum: {
        values: ["beginner", "intermediate", "advanced"],
        message: "Difficulty must be beginner, intermediate, or advanced"
      }
    },

    description: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

/* ---------- INDEXING (for faster search queries) ---------- */
// courseSchema.index({ course_id: 1 });
// courseSchema.index({ subject: 1, level: 1 });

/* ---------- EXPORT MODEL ---------- */
const Course = mongoose.model("Course", courseSchema);

export default Course;