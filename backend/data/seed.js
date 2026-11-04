// Inserts sample data the first time the database is created.
const sampleCourses = [
  {
    title: "Highcharts Fundamentals",
    description: "Build your first interactive chart and learn the core options.",
    level: "Beginner",
    topic: "Chart basics",
    duration: "1h 30m",
    modules: [
      { title: "Getting started", lessons: ["What is Highcharts?", "Your first chart"] },
      { title: "Chart options", lessons: ["Titles and axes", "Series and data"] },
    ],
  },
  {
    title: "Working with Data",
    description: "Load, format and update data in your charts.",
    level: "Intermediate",
    topic: "Data",
    duration: "1h",
    modules: [
      { title: "Data formats", lessons: ["Arrays and objects", "Loading JSON"] },
    ],
  },
  {
    title: "Advanced Chart Types",
    description: "Use stock, map and drilldown charts for complex data.",
    level: "Advanced",
    topic: "Advanced chart types",
    duration: "2h",
    modules: [
      { title: "Beyond the basics", lessons: ["Drilldown", "Stock charts"] },
    ],
  },
];

function seed(db) {
  const insertCourse = db.prepare(
    "INSERT INTO courses (title, description, level, topic, duration) VALUES (?, ?, ?, ?, ?)"
  );
  const insertModule = db.prepare(
    "INSERT INTO modules (course_id, title, position) VALUES (?, ?, ?)"
  );
  const insertLesson = db.prepare(
    "INSERT INTO lessons (module_id, title, content, position) VALUES (?, ?, ?, ?)"
  );
  const insertUser = db.prepare("INSERT INTO users (name, email) VALUES (?, ?)");

  const insertAll = db.transaction(() => {
    for (const course of sampleCourses) {
      const courseId = insertCourse.run(
        course.title, course.description, course.level, course.topic, course.duration
      ).lastInsertRowid;

      course.modules.forEach((module, m) => {
        const moduleId = insertModule.run(courseId, module.title, m + 1).lastInsertRowid;
        module.lessons.forEach((lessonTitle, l) => {
          insertLesson.run(moduleId, lessonTitle, "Lesson content coming soon.", l + 1);
        });
      });
    }

    // Test user until login is implemented
    insertUser.run("Markus", "markus@example.com");
  });

  insertAll();
}

module.exports = seed;