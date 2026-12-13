// SQL for the choices on the Get started steps
const db = require("./db");

function getRoles() {
  return db
    .prepare("SELECT value, label, description, icon FROM roles ORDER BY position")
    .all();
}

function getInterests() {
  return db
    .prepare("SELECT value, label, topic, icon FROM interests ORDER BY position")
    .all();
}

module.exports = { getRoles, getInterests };