const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export async function getCourses() {
  const response = await fetch(`${API_URL}/api/courses`);
  if (!response.ok) {
    throw new Error("Failed to fetch courses");
  }
  return response.json();
}
