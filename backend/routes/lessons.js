const express = require("express");
const { completeLessonForUser } = require("../controllers/progressController");

const router = express.Router();

router.post("/:id/completion", completeLessonForUser);

module.exports = router;

