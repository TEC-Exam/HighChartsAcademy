const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export async function getCourses() {
  const response = await fetch(`${API_URL}/api/courses`);
  if (!response.ok) throw new Error("Failed to fetch courses");
  return response.json();
}

// Returns one course with modules and lessons, or null if it does not exist (404).
export async function getCourse(id) {
  const response = await fetch(`${API_URL}/api/courses/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Failed to fetch course");
  return response.json();
}
