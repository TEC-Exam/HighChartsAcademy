const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");
const seed = require("./seed");

const db = new Database(path.join(__dirname, "academy.db"));
db.pragma("foreign_keys = ON");

// Create tables if they do not exist
const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
db.exec(schema);

// Add sample data the first time
const { count } = db.prepare("SELECT COUNT(*) AS count FROM courses").get();
if (count === 0) {
  seed(db);
}

module.exports = db;