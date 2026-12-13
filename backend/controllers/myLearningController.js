const { getMyLearning } = require("../data/myLearningRepository");
const { TEST_USER_ID } = require("../config");

// GET /api/my-learning – returns the courses the current user is enrolled in, with progress
function getMyLearningCourses(req, res) {
     try {
    res.json(getMyLearning(TEST_USER_ID));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load My Learning" });
  }
}

module.exports = { getMyLearningCourses };