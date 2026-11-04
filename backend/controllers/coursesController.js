const { getAllCourses: findAllCourses } = require("../data/coursesRepository");

// GET /api/courses – returns all courses from the database
function getAllCourses(req, res) {
  try {
    res.json(findAllCourses());
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load courses" });
  }
}

module.exports = { getAllCourses };