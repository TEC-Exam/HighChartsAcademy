// SQL for users
const db = require("./db");

function getUserById(id) {
  return db.prepare("SELECT id, name, email FROM users WHERE id = ?").get(id);
}

module.exports = { getUserById };