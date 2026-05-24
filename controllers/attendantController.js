const Attendant = require("../models/Attendant");

// POST /attendants
exports.createAttendant = async (req, res) => {
  try {
    const attendant = await Attendant.create(req.body);
    res.status(201).json({ success: true, data: attendant });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET /attendants
exports.getAllAttendants = async (req, res) => {
  try {
    const attendants = await Attendant.find();
    res.status(200).json({ success: true, count: attendants.length, data: attendants });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
