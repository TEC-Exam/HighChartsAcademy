// SQL for lesson prgress: which lessons a user has completed
const db = require("./db");

function lessonExists(lessonId) {
    const lesson = db.prepare("SELECT id FROM lessons WHERE id = ?").get(lessonId);
    return lesson !== undefined;
}

// Returns true if the lesson was saved now, false if it was already completed
function completeLesson(userId, lessonId) {
    const result = db
        .prepare("INSERT OR IGNORE INTO lesson_progress (user_id, lesson_id) VALUES (?, ?)")
        .run(userId, lessonId);
    return result.changes === 1;
}

//The ids of the lessons in one course that the user has completed
function getCompletedLessonIds(userId, courseId) {
    const rows = db
        .prepare(
            `SELECT lesson_progress.lesson_id AS id 
            FROM lesson_progress
            JOIN lessons ON lessons.id = lesson_progress.lesson_id
            JOIN modules ON modules.id = lessons.module_id
            WHERE lesson_progress.user_id = ? AND modules.course_id = ?`
        )
        .all(userId, courseId);
    return rows.map((row) => row.id);
}

module.exports = { lessonExists, completeLesson, getCompletedLessonIds };

