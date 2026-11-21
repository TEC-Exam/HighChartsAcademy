// Inserts sample data the first time the database is created.
// The six courses match the course catalogue in Figma.
const sampleCourses = [
  {
    title: "Highcharts Fundamentals",
    description: "Build your first interactive chart and learn the core options.",
    level: "Beginner",
    topic: "Data visualization",
    duration: "1h 30m",
    durationMinutes: 90,
    ctaTitle: "Ready to build your first chart?",
    outcomes: [
      "Create and configure your first chart",
      "Work with series, axes and tooltips",
      "Apply themes and custom styling",
    ],
    modules: [
      { title: "Introduction to Highcharts", lessons: ["Welcome to Highcharts", "Your First Chart", "Anatomy of a Chart"] },
      { title: "Chart Types & Configuration", lessons: ["Choosing a Chart Type", "Configuring Axes and Series", "Exercise: Add a Second Series"] },
      { title: "Styling & Theming", lessons: ["Styling Your Chart", "Working with Themes", "Exercise: Apply a Theme"] },
      { title: "Interactivity & Events", lessons: ["Tooltips and Legends", "Handling Chart Events", "Exercise: Make It Interactive"] },
    ],
  },
  {
    title: "Building Dashboards with Highcharts",
    description: "Combine multiple charts into one live, data-driven dashboard.",
    level: "Intermediate",
    topic: "Dashboards",
    duration: "2h 15m",
    durationMinutes: 135,
    ctaTitle: "Ready to level up your charts?",
    outcomes: [],
    modules: [
      { title: "Planning a dashboard", lessons: ["Choosing the right charts", "Layout and hierarchy"] },
      { title: "Connecting the charts", lessons: ["Shared data sources", "Synchronised tooltips"] },
      { title: "Live data", lessons: ["Updating charts with new data", "Performance tips"] },
    ],
  },
  {
    title: "Accessible Data Visualization",
    description: "Make charts usable with screen readers and keyboard navigation.",
    level: "Intermediate",
    topic: "Accessibility",
    duration: "1h 45m",
    durationMinutes: 105,
    ctaTitle: "Ready to level up your charts?",
    outcomes: [],
    modules: [
      { title: "Why accessibility matters", lessons: ["Who uses assistive technology", "WCAG for charts"] },
      { title: "The accessibility module", lessons: ["Screen reader descriptions", "Keyboard navigation"] },
      { title: "Colour and contrast", lessons: ["Colour-blind friendly palettes", "Patterns and labels"] },
    ],
  },
  {
    title: "Advanced Chart Interactions",
    description: "Add drilldowns, tooltips and custom events to your charts.",
    level: "Advanced",
    topic: "Interactivity",
    duration: "2h 40m",
    durationMinutes: 160,
    ctaTitle: "Ready to level up your charts?",
    outcomes: [],
    modules: [
      { title: "Drilldown", lessons: ["Drilldown basics", "Multi-level drilldown"] },
      { title: "Custom tooltips", lessons: ["Formatting tooltips", "Shared and split tooltips"] },
      { title: "Events", lessons: ["Click and hover events", "Updating charts from events"] },
    ],
  },
  {
    title: "Data Visualization Principles",
    description: "Learn the core principles behind clear, honest charts.",
    level: "Beginner",
    topic: "Data visualization",
    duration: "1h 10m",
    durationMinutes: 70,
    ctaTitle: "Ready to build your first chart?",
    outcomes: [],
    modules: [
      { title: "Choosing a chart type", lessons: ["Comparisons and trends", "Parts of a whole"] },
      { title: "Clear and honest charts", lessons: ["Axes that do not mislead", "Less is more"] },
    ],
  },
  {
    title: "Storytelling with Charts",
    description: "Use visualization to guide the viewer toward one clear insight.",
    level: "Beginner",
    topic: "Data visualization",
    duration: "1h 20m",
    durationMinutes: 80,
    ctaTitle: "Ready to build your first chart?",
    outcomes: [],
    modules: [
      { title: "Finding the story", lessons: ["What is the key message?", "Knowing your audience"] },
      { title: "Guiding attention", lessons: ["Highlighting what matters", "Annotations and titles"] },
    ],
  },
];

function seed(db) {
  const insertCourse = db.prepare(
    "INSERT INTO courses (title, description, level, topic, duration, duration_minutes, cta_title) VALUES (?, ?, ?, ?, ?, ?, ?)"
  );
  const insertOutcome = db.prepare(
    "INSERT INTO learning_outcomes (course_id, text, position) VALUES (?, ?, ?)"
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
        course.title,
        course.description,
        course.level,
        course.topic,
        course.duration,
        course.durationMinutes,
        course.ctaTitle
      ).lastInsertRowid;

      course.outcomes.forEach((text, o) => {
        insertOutcome.run(courseId, text, o + 1);
      });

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