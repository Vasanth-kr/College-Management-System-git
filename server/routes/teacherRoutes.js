const express = require("express");

const {
  createTeacher,
  getTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
} = require("../controllers/teacherController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

const router = express.Router();

router
  .route("/")
  .get(
    protect,
    authorize("admin", "teacher"),
    getTeachers
  )
  .post(
    protect,
    authorize("admin"),
    createTeacher
  );

router
  .route("/:id")
  .get(
    protect,
    authorize("admin", "teacher"),
    getTeacherById
  )
  .put(
    protect,
    authorize("admin"),
    updateTeacher
  )
  .delete(
    protect,
    authorize("admin"),
    deleteTeacher
  );

module.exports = router;