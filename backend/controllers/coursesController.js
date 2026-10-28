const courses = require("../data/courses");

// GET /api/courses – returns all courses as JSON
function getAllCourses(req, res) {
  res.json(courses);
}

module.exports = { getAllCourses };