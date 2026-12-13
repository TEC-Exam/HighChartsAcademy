const express = require("express");
const { completeLessonForUser } = require("../controllers/progressController");
const { getLessonById } = require("../controllers/lessonsController");

const router = express.Router();

router.get("/:id", getLessonById);
router.post("/:id/completion", completeLessonForUser);

module.exports = router;