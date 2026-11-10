// All SQL for enrollments. Every query uses parameters (?).
const db = require("./db");

function isEnrolled(userId, courseId) {
  const row = db
    .prepare("SELECT 1 FROM enrollments WHERE user_id = ? AND course_id = ?")
    .get(userId, courseId);
  return Boolean(row);
}

// Returns true if a new enrollment was created, false if the user was already enrolled.
function enroll(userId, courseId) {
  const result = db
    .prepare(
      "INSERT OR IGNORE INTO enrollments (user_id, course_id, enrolled_at) VALUES (?, ?, datetime('now'))"
    )
    .run(userId, courseId);
  return result.changes > 0;
}

// Leaving a course also deletes the progress for that course, so no data is kept that the user no longer wants.
const leaveCourse = db.transaction((userId, courseId) => {
  db.prepare(
    `DELETE FROM lesson_progress
     WHERE user_id = ?
       AND lesson_id IN (
         SELECT lessons.id FROM lessons
         JOIN modules ON lessons.module_id = modules.id
         WHERE modules.course_id = ?
       )`
  ).run(userId, courseId);

  db.prepare("DELETE FROM enrollments WHERE user_id = ? AND course_id = ?").run(userId, courseId);
});

module.exports = { isEnrolled, enroll, leaveCourse };
