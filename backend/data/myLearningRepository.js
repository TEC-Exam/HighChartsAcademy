//All SQL for My Learning. Every query uses parameters (?).
const db = require("./db");

//Return the courses the user is enrolled in, with progress and the next lesson
function getMyLearning(userId) {
    const courses = db
    .prepare(
        `SELECT courses.id, courses.title, courses.level, courses.duration,
              courses.duration_minutes AS durationMinutes
       FROM enrollments
       JOIN courses ON courses.id = enrollments.course_id
       WHERE enrollments.user_id = ?
       ORDER BY enrollments.enrolled_at`
    )
    .all(userId);

    const countTotal = db.prepare(
        `SELECT COUNT(*) AS total
     FROM lessons
     JOIN modules ON lessons.module_id = modules.id
     WHERE modules.course_id = ?`
  );

   const countCompleted = db.prepare(
        `SELECT COUNT(*) AS completed
     FROM lesson_progress
     JOIN lessons ON lessons.id = lesson_progress.lesson_id
     JOIN modules ON lessons.module_id = modules.id
     WHERE lesson_progress.user_id = ? AND modules.course_id = ?`
  );

    const findNextLesson = db.prepare(
        `SELECT lessons.id, lessons.title
     FROM lessons
     JOIN modules ON lessons.module_id = modules.id
     WHERE modules.course_id = ?
       AND lessons.id NOT IN (SELECT lesson_id FROM lesson_progress WHERE user_id = ?)
     ORDER BY modules.position, lessons.position
     LIMIT 1`
    );

    return courses.map((course) => ({
        ...course,
        totalLessons: countTotal.get(course.id).total,
    completedLessons: countCompleted.get(userId, course.id).completed,
    nextLesson: findNextLesson.get(course.id, userId) || null,
  }));
}

module.exports = { getMyLearning };