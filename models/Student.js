const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Student name is required"] },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    studentId: {
      type: String,
      required: [true, "Student ID is required"],
      unique: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
