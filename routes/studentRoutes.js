const express = require("express");
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  getStudentById,
} = require("../controllers/studentController");

router.route("/").get(getAllStudents).post(createStudent);
router.route("/:id").get(getStudentById);

module.exports = router;
