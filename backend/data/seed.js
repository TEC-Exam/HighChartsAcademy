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
    pathPosition: 2,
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
    pathPosition: 5,
    outcomes: [
      "Choose the right charts and layout for a dashboard",
      "Connect charts with shared data and synchronised tooltips",
      "Update charts with live data and keep them fast",
    ],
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
    pathPosition: 4,
    outcomes: [
      "Understand who uses assistive technology and what WCAG requires",
      "Add screen reader descriptions and keyboard navigation",
      "Use colour-blind friendly palettes, patterns and labels",
    ],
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
    pathPosition: 6,
    outcomes: [
      "Add drilldown, including multi-level drilldown",
      "Format tooltips, including shared and split tooltips",
      "Respond to click and hover events and update charts from them",
    ],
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
    pathPosition: 1,
    outcomes: [
      "Pick the right chart for comparisons, trends and parts of a whole",
      "Avoid axes that mislead the viewer",
      "Keep charts clear by leaving out what does not help",
    ],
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
    pathPosition: 3,
    outcomes: [
      "Find the key message in your data",
      "Shape a chart for your audience",
      "Guide attention with highlights, annotations and titles",
    ],
    modules: [
      { title: "Finding the story", lessons: ["What is the key message?", "Knowing your audience"] },
      { title: "Guiding attention", lessons: ["Highlighting what matters", "Annotations and titles"] },
    ],
  },
];

// The choices on the Get started steps. The icons are in frontend/public/icons.
const sampleRoles = [
  { value: "developer", label: "Developer", description: "I build apps and want to use Highcharts in code.", icon: "/icons/role-developer.svg" },
  { value: "designer", label: "Designer", description: "I design interfaces and want to visualize data clearly.", icon: "/icons/role-designer.svg" },
  { value: "manager", label: "Manager", description: "I lead a team and want to understand what Highcharts can do.", icon: "/icons/role-manager.svg" },
  { value: "student", label: "Student", description: "I am learning and want to use Highcharts in a project.", icon: "/icons/role-student.svg" },
  { value: "data-scientist", label: "Data Scientist", description: "I work with data and want to communicate it clearly.", icon: "/icons/role-data-scientist.svg" },
  { value: "other", label: "Other", description: "I have a different role and want to learn Highcharts.", icon: "/icons/role-other.svg" },
];

// Each interest points to a course topic, so we can suggest courses
const sampleInterests = [
  { value: "fundamentals", label: "Chart Fundamentals", topic: "Data visualization", icon: "/icons/interest-chart-fundamentals.svg" },
  { value: "dashboards", label: "Dashboards", topic: "Dashboards", icon: "/icons/interest-dashboards.svg" },
  { value: "real-time", label: "Real-time Data", topic: "Dashboards", icon: "/icons/interest-real-time-data.svg" },
  { value: "accessibility", label: "Accessibility", topic: "Accessibility", icon: "/icons/interest-accessibility.svg" },
  { value: "styling", label: "Custom Styling", topic: "Interactivity", icon: "/icons/interest-custom-styling.svg" },
  { value: "storytelling", label: "Data Storytelling", topic: "Data visualization", icon: "/icons/interest-data-storytelling.svg" },
];

// Lesson texts from the Lesson reader in Figma.
// Format: an empty line between blocks, "## " for headings,
// ~~~ before and after code, and "> " for the key takeaway.
// [chart] shows the chart from LessonChart.jsx in the frontend.
// Lessons that are not listed here get "Lesson content coming soon."
const lessonContent = {
  "Configuring Axes and Series": `Give your data a clear frame of reference. In this lesson, you’ll label a chart’s axes and understand how Highcharts turns a series into visible data.

## Start with the axes

The xAxis defines your categories. The yAxis describes the values being measured. Here, each quarter is a category and the vertical axis measures units sold.

~~~
xAxis: {
  categories: ['Q1', 'Q2', 'Q3', 'Q4']
},
yAxis: {
  title: { text: 'Units' }
}
~~~

[chart]

## One series, one set of values

A series groups related data points. The first number maps to Q1, the second to Q2, and so on. Name each series so the chart legend tells readers what it represents.

~~~
series: [{
  name: 'Last year',
  data: [1, 4, 3, 5]
}]
~~~

> xAxis and yAxis define how your data is read and labeled. Get these right before styling anything else.

Next, add another series to compare last year’s and this year’s values side by side.`,
};

function seed(db) {
  const insertCourse = db.prepare(
    "INSERT INTO courses (title, description, level, topic, duration, duration_minutes, cta_title, path_position) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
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

    const insertRole = db.prepare(
    "INSERT INTO roles (value, label, description, icon, position) VALUES (?, ?, ?, ?, ?)"
  );
  const insertInterest = db.prepare(
    "INSERT INTO interests (value, label, topic, icon, position) VALUES (?, ?, ?, ?, ?)"
  );

  const insertAll = db.transaction(() => {
    for (const course of sampleCourses) {
      const courseId = insertCourse.run(
        course.title,
        course.description,
        course.level,
        course.topic,
        course.duration,
        course.durationMinutes,
        course.ctaTitle,
        course.pathPosition
      ).lastInsertRowid;

      course.outcomes.forEach((text, o) => {
        insertOutcome.run(courseId, text, o + 1);
      });

      course.modules.forEach((module, m) => {
        const moduleId = insertModule.run(courseId, module.title, m + 1).lastInsertRowid;
               module.lessons.forEach((lessonTitle, l) => {
          insertLesson.run(moduleId, lessonTitle, lessonContent[lessonTitle] || "Lesson content coming soon.", l + 1);
        });
      });
    }


    sampleRoles.forEach((role, r) => {
      insertRole.run(role.value, role.label, role.description, role.icon, r + 1);
    });

    sampleInterests.forEach((interest, i) => {
      insertInterest.run(interest.value, interest.label, interest.topic, interest.icon, i + 1);
    });

    // Test user until login is implemented
        insertUser.run("Markus Larsen", "markus@example.com");
  });

  insertAll();
}

module.exports = seed;