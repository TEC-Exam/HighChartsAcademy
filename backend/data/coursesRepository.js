// All SQL for courses lives here. Every query uses parameters (?) – never string concatenation.
const db = require("./db");

// All courses, with the number of modules for the course cards ("4 modules")
function getAllCourses() {
  return db
    .prepare(
      `SELECT id, title, description, level, topic, duration,
              (SELECT COUNT(*) FROM modules WHERE modules.course_id = courses.id) AS moduleCount
       FROM courses
       ORDER BY id`
    )
    .all();
}

// Returns one course with its modules and lessons, or null if the course does not exist.
function getCourseById(id) {
  const course = db
    .prepare("SELECT id, title, description, level, topic, duration FROM courses WHERE id = ?")
    .get(id);

  if (!course) {
    return null;
  }

  const modules = db
    .prepare("SELECT id, title, position FROM modules WHERE course_id = ? ORDER BY position")
    .all(id);

  const findLessons = db.prepare(
    "SELECT id, title, position FROM lessons WHERE module_id = ? ORDER BY position"
  );

  return {
    ...course,
    modules: modules.map((module) => ({
      ...module,
      lessons: findLessons.all(module.id),
    })),
  };
}

module.exports = { getAllCourses, getCourseById };
