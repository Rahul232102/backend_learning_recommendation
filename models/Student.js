import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    student_id: {
      type: String,
      required: [true, "Student ID is required"],
      unique: true,
      trim: true,
      uppercase: true
    },

    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"]
    },

    level: {
      type: String,
      required: [true, "Education level is required"],
      enum: {
        values: ["school", "college"],
        message: "Level must be either 'school' or 'college'"
      }
    },

    class_year: {
      type: String,
      required: [true, "Class or year is required"],
      trim: true
    },

    stream: {
      type: String,
      required: [true, "Stream is required"],
      enum: {
        values: ["science", "commerce", "arts", "engineering"],
        message: "Stream must be science, commerce, arts, or engineering"
      }
    },

    goal: {
      type: String,
      required: [true, "Student goal is required"],
      trim: true,
      lowercase: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

/* ---------- INDEXES FOR FAST QUERIES ---------- */

// studentSchema.index({ student_id: 1 });
// studentSchema.index({ stream: 1 });
// studentSchema.index({ goal: 1 });

/* ---------- EXPORT MODEL ---------- */

const Student = mongoose.model("Student", studentSchema);

export default Student;