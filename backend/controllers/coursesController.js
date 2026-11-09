const {
  getAllCourses: findAllCourses,
  getCourseById: findCourseById,
} = require("../data/coursesRepository");

function getAllCourses(req, res) {
  try {
    res.json(findAllCourses());
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load courses" });
  }
}

function getCourseById(req, res) {
  const id = Number(req.params.id);

  // 400 Bad Request: the id must be a positive whole number
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "Course id must be a positive number" });
  }

  try {
    const course = findCourseById(id);

    // 404 Not Found: no course with this id
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load course" });
  }
}

module.exports = { getAllCourses, getCourseById };
