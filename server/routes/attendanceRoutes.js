const express = require("express");

const {
  markAttendance,
  getAttendance,
} = require(
  "../controllers/attendanceController"
);

const router = express.Router();

router
  .route("/")
  .get(getAttendance)
  .post(markAttendance);

module.exports = router;