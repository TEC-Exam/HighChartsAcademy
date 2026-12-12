const {
  getAllCourses: findAllCourses,
  getCourseById: findCourseById,
} = require("../data/coursesRepository");
const { isEnrolled } = require("../data/enrollmentsRepository");
const { getCompletedLessonIds } = require("../data/progressRepository");
const { TEST_USER_ID } = require("../config");

// GET /api/courses – returns all courses from the database
function getAllCourses(req, res) {
  try {
    res.json(findAllCourses());
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load courses" });
  }
}

// GET /api/courses/:id – returns one course with its modules and lessons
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

       // Mark each lesson as completed or not for the test user
    const completedIds = getCompletedLessonIds(TEST_USER_ID, id);
    const modules = course.modules.map((module) => ({
      ...module,
      lessons: module.lessons.map((lesson) => ({
        ...lesson,
        completed: completedIds.includes(lesson.id),
      })),
    }));

    // Tell the frontend whether the test user is enrolled
    res.json({ ...course, modules, enrolled: isEnrolled(TEST_USER_ID, id) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load course" });
  }
}

module.exports = { getAllCourses, getCourseById };
