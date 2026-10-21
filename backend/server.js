
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary course data
const courses = [
  {
    id: 1,
    title: "Highcharts Fundamentals",
    level: "Beginner",
    duration: "1h 30m",
  },
  {
    id: 2,
    title: "Working with Data",
    level: "Intermediate",
    duration: "1h",
  },
  {
    id: 3,
    title: "Advanced Chart Types",
    level: "Advanced",
    duration: "2h",
  },
];

// API endpoint
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
