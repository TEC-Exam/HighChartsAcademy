// Helpers for searching, filtering and sorting courses in the catalogue.

// "1h 30m" → 90, "2h" → 120, "45m" → 45
export function durationInMinutes(duration = "") {
  const hours = Number(duration.match(/(\d+)\s*h/)?.[1] ?? 0);
  const minutes = Number(duration.match(/(\d+)\s*m/)?.[1] ?? 0);
  return hours * 60 + minutes;
}

export const DURATION_OPTIONS = [
  { value: "short", label: "Under 1h 30m", matches: (min) => min < 90 },
  { value: "medium", label: "1h 30m – 2h", matches: (min) => min >= 90 && min <= 120 },
  { value: "long", label: "Over 2h", matches: (min) => min > 120 },
];

export const LEVEL_OPTIONS = [
  { value: "Beginner", label: "Beginner" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Advanced", label: "Advanced" },
];

const LEVEL_ORDER = { Beginner: 1, Intermediate: 2, Advanced: 3 };

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "shortest", label: "Shortest first" },
  { value: "longest", label: "Longest first" },
  { value: "level", label: "Level: Beginner first" },
];

// "data visualization" → "Data Visualization" (same capitalisation as the filters in Figma)
export function toTitleCase(text = "") {
  return text.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// The topics that exist in the courses, in alphabetical order
export function topicOptions(courses) {
  const topics = [...new Set(courses.map((course) => course.topic).filter(Boolean))];
  return topics.sort().map((topic) => ({ value: topic, label: toTitleCase(topic) }));
}

// Returns true when the course matches the search text and every chosen filter
export function matchesFilters(course, { query, topic, level, duration }) {
  const search = query.trim().toLowerCase();
  const text = `${course.title} ${course.description} ${course.topic}`.toLowerCase();
  const durationOption = DURATION_OPTIONS.find((option) => option.value === duration);

  return (
    (search === "" || text.includes(search)) &&
    (topic === "" || course.topic === topic) &&
    (level === "" || course.level === level) &&
    (!durationOption || durationOption.matches(durationInMinutes(course.duration)))
  );
}

// Returns a new, sorted list. "recommended" keeps the order from the database.
export function sortCourses(courses, sort) {
  const sorted = [...courses];
  if (sort === "shortest") sorted.sort((a, b) => durationInMinutes(a.duration) - durationInMinutes(b.duration));
  if (sort === "longest") sorted.sort((a, b) => durationInMinutes(b.duration) - durationInMinutes(a.duration));
  if (sort === "level") sorted.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);
  return sorted;
}
