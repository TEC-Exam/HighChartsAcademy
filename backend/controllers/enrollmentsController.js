const { getCourseById } = require("../data/coursesRepository");
const { enroll, leaveCourse } = require("../data/enrollmentsRepository");
const { TEST_USER_ID } = require("../config");

// Returns the course id from the URL, or null if it is not a positive whole number
function parseCourseId(req) {
  const id = Number(req.params.id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// POST /api/courses/:id/enrollment – enrolls the current user in the course
function enrollInCourse(req, res) {
  const id = parseCourseId(req);
  if (!id) {
    return res.status(400).json({ error: "Course id must be a positive number" });
  }

  try {
    if (!getCourseById(id)) {
      return res.status(404).json({ error: "Course not found" });
    }

    const created = enroll(TEST_USER_ID, id);
    // 201 Created the first time, 200 OK if the user was already enrolled
    res.status(created ? 201 : 200).json({ enrolled: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not enroll in course" });
  }
}

// DELETE /api/courses/:id/enrollment – the user leaves the course (and its progress is deleted)
function leaveCourseEnrollment(req, res) {
  const id = parseCourseId(req);
  if (!id) {
    return res.status(400).json({ error: "Course id must be a positive number" });
  }

  try {
    leaveCourse(TEST_USER_ID, id);
    // 204 No Content: done, nothing to send back
    res.status(204).end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not leave course" });
  }
}

module.exports = { enrollInCourse, leaveCourseEnrollment };
