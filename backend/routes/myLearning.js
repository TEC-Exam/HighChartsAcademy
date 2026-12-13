const express = require("express");
const { getMyLearningCourses } = require("../controllers/myLearningController");

const router = express.Router();

router.get("/", getMyLearningCourses);

module.exports = router;