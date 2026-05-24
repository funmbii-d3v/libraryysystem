const mongoose = require("mongoose");

const attendantSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Attendant name is required"] },
    staffId: {
      type: String,
      required: [true, "Staff ID is required"],
      unique: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Attendant", attendantSchema);
