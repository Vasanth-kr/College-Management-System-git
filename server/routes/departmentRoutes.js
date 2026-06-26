const express = require("express");

const {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} = require("../controllers/departmentController");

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
    getDepartments
  )
  .post(
    protect,
    authorize("admin"),
    createDepartment
  );

router
  .route("/:id")
  .get(
    protect,
    authorize("admin", "teacher"),
    getDepartmentById
  )
  .put(
    protect,
    authorize("admin"),
    updateDepartment
  )
  .delete(
    protect,
    authorize("admin"),
    deleteDepartment
  );

module.exports = router;