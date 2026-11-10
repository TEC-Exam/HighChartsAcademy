const express = require("express");
const { getAllCourses, getCourseById } = require("../controllers/coursesController");
const { enrollInCourse, leaveCourseEnrollment } = require("../controllers/enrollmentsController");

const router = express.Router();

router.get("/", getAllCourses);
router.get("/:id", getCourseById);
router.post("/:id/enrollment", enrollInCourse);
router.delete("/:id/enrollment", leaveCourseEnrollment);

module.exports = router;
