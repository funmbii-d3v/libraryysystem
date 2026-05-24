const express = require("express");
const router = express.Router();
const {
  createAttendant,
  getAllAttendants,
} = require("../controllers/attendantController");

router.route("/").get(getAllAttendants).post(createAttendant);

module.exports = router;
