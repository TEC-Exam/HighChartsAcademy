const { getLessonById: findLessonById } = require("../data/lessonsRepository");

// GET /api/lessons/:id: one lesson with its module, course and the previous and next lesson
function getLessonById(req, res) {
  const id = Number(req.params.id);

  // 400 Bad Request: the id must be a positive whole number
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "Lesson id must be a positive number" });
  }

  try {
    const lesson = findLessonById(id);

    // 404 Not Found: no lesson with this id
    if (!lesson) {
      return res.status(404).json({ error: "Lesson not found" });
    }

    res.json(lesson);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load lesson" });
  }
}

module.exports = { getLessonById };