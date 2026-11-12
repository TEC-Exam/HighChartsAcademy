// Data and helpers for the Get started steps (role and interests).
//
// Privacy: role and interests are optional ("Skip for now") and are only kept in this
// browser tab (sessionStorage) while the user clicks through. Nothing is sent to the server.

export const ROLES = [
  { value: "developer", label: "Developer", description: "I build apps and want to use Highcharts in code.", icon: "code" },
  { value: "designer", label: "Designer", description: "I design interfaces and want to visualize data clearly.", icon: "pen" },
  { value: "manager", label: "Manager", description: "I lead a team and want to understand what Highcharts can do.", icon: "users" },
  { value: "student", label: "Student", description: "I am learning and want to use Highcharts in a project.", icon: "cap" },
  { value: "data-scientist", label: "Data Scientist", description: "I work with data and want to communicate it clearly.", icon: "scatter" },
  { value: "other", label: "Other", description: "I have a different role and want to learn Highcharts.", icon: "compass" },
];

// Each interest points to a topic in the course database, so we can suggest courses
export const INTERESTS = [
  { value: "fundamentals", label: "Chart Fundamentals", topic: "Data visualization", icon: "bars" },
  { value: "dashboards", label: "Dashboards", topic: "Dashboards", icon: "grid" },
  { value: "real-time", label: "Real-time Data", topic: "Dashboards", icon: "pulse" },
  { value: "accessibility", label: "Accessibility", topic: "Accessibility", icon: "access" },
  { value: "styling", label: "Custom Styling", topic: "Interactivity", icon: "palette" },
  { value: "storytelling", label: "Data Storytelling", topic: "Data visualization", icon: "trend" },
];

const STORAGE_KEY = "academy-onboarding";

// sessionStorage can be blocked (private mode), so every read and write is wrapped in try/catch
export function loadOnboarding() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) ?? { role: "", interests: [] };
  } catch {
    return { role: "", interests: [] };
  }
}

export function saveOnboarding(data) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Not saved – the steps still work, the choices are just not remembered
  }
}

const LEVEL_ORDER = { Beginner: 1, Intermediate: 2, Advanced: 3 };

// Picks up to two courses that match the chosen interests, easiest first
export function recommendCourses(courses, interestValues) {
  const topics = INTERESTS.filter((i) => interestValues.includes(i.value)).map((i) => i.topic);
  return courses
    .filter((course) => topics.includes(course.topic))
    .sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || a.id - b.id)
    .slice(0, 2);
}
