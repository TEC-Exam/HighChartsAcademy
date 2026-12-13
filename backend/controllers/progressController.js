const {lessonExists, completeLesson } = require("../data/progressRepository");
const { TEST_USER_ID } = require("../config");

// POST /api/lessons/:id/completion - the test user has completed the lesson
function completeLessonForUser(req, res) {
    const id = Number(req.params.id);

    //400 Bad Request: the id must be positive whole number
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ error: "Lesson id must be a positive number" });
    }

    try {
        //404 Not Found: no lesson with this id
        if (!lessonExists(id)) {
            return res.status(404).json({ error: "Lesson not found" });
        }

        //201 the first time, 200 if lessons was already completed
        const isNew = completeLesson(TEST_USER_ID, id);
        res.status(isNew ? 201 : 200).json({ lessonId: id, completed: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Could not save your progress" });
    }
}

module.exports = { completeLessonForUser };
