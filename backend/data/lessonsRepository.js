// All SQL for lessons. Every query uses parameters (?).
const db = require("./db");

// Returns one lesson with its module and course, and the ids of the previous
// and next lesson in the course. Returns null if the lesson does not exist.
function getLessonById(id) {
  const lesson = db
    .prepare(
      `SELECT lessons.id, lessons.title, lessons.content,
              modules.title AS moduleTitle,
              courses.id AS courseId, courses.title AS courseTitle
       FROM lessons
       JOIN modules ON modules.id = lessons.module_id
       JOIN courses ON courses.id = modules.course_id
       WHERE lessons.id = ?`
    )
    .get(id);

  if (!lesson) {
    return null;
  }

  // All lessons in the course, in the order they are shown
  const lessonIds = db
    .prepare(
      `SELECT lessons.id
       FROM lessons
       JOIN modules ON modules.id = lessons.module_id
       WHERE modules.course_id = ?
       ORDER BY modules.position, lessons.position`
    )
    .all(lesson.courseId)
    .map((row) => row.id);

  const index = lessonIds.indexOf(lesson.id);

  return {
    ...lesson,
    previousLessonId: lessonIds[index - 1] ?? null,
    nextLessonId: lessonIds[index + 1] ?? null,
  };
}

module.exports = { getLessonById };