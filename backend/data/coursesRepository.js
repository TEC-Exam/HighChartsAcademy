const db = require("./db");

function getAllCourses() {
  return db
    .prepare("SELECT id, title, description, level, topic, duration FROM courses ORDER BY id")
    .all();
}

module.exports = { getAllCourses };