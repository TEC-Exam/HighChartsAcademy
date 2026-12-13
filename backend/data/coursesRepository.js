// All SQL for courses lives here. Every query uses parameters (?) – never string concatenation.
const db = require("./db");

// All courses, with the number of modules for the course cards ("4 modules")
function getAllCourses() {
  return db
    .prepare(
      `SELECT id, title, description, level, topic, duration,
              duration_minutes AS durationMinutes,
              path_position AS pathPosition,
              (SELECT COUNT(*) FROM modules WHERE modules.course_id = courses.id) AS moduleCount
       FROM courses
       ORDER BY id`
    )
    .all();
}

// Returns one course with its learning outcomes, modules and lessons,
// or null if the course does not exist.
function getCourseById(id) {
  const course = db
    .prepare(
      `SELECT id, title, description, level, topic, duration,
              duration_minutes AS durationMinutes,
              cta_title AS ctaTitle
       FROM courses
       WHERE id = ?`
    )
    .get(id);

  if (!course) {
    return null;
  }

  const outcomes = db
    .prepare("SELECT id, text FROM learning_outcomes WHERE course_id = ? ORDER BY position")
    .all(id);

  const modules = db
    .prepare("SELECT id, title, position FROM modules WHERE course_id = ? ORDER BY position")
    .all(id);

  const findLessons = db.prepare(
    "SELECT id, title, position FROM lessons WHERE module_id = ? ORDER BY position"
  );

  return {
    ...course,
    outcomes,
    modules: modules.map((module) => ({
      ...module,
      lessons: findLessons.all(module.id),
    })),
  };
}

module.exports = { getAllCourses, getCourseById };