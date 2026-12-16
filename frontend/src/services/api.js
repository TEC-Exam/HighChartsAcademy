// Uses VITE_API_URL if it is set (for example when the app is deployed), otherwise the local backend
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const API_URL = `${BASE_URL}/api/courses`;

// Gets all courses
export async function getCourses() {
  const response = await fetch(API_URL);

if (!response.ok) {
  throw new Error ("Could not load courses")
}

return response.json(); 
}

//Gets one course. Returns null if the course does not exist
export async function getCourse(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (response.status === 404){
    return null;
  }
  if (!response.ok) {
    throw new Error ("Could not load course")
  }
  return response.json(); 
}

//Enrolls the test user in a course
export async function enrollInCourse(id) {
  const response = await fetch(`${API_URL}/${id}/enrollment`, {
    method: "POST",
  }); 

  if (!response.ok) {
    throw new Error ("Could not enroll in course")
  }

  return response.json();
}

//Removes the test user from the course. The server responds with 204 and no content 
export async function leaveCourse(id) {
  const response = await fetch(`${API_URL}/${id}/enrollment`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error ("Could not leave course"); 
  }
}

// Gets the roles and interests for the Get started steps
export async function getOnboardingOptions() {
  const response = await fetch(`${BASE_URL}/api/onboarding`);

  if (!response.ok) {
    throw new Error("Could not load the Get started options");
  }

  return response.json();
}

// Saves that the test user has completed a lesson
export async function completeLesson(lessonId) {
  const response = await fetch(`${BASE_URL}/api/lessons/${lessonId}/completion`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Could not save your progress");
  }

  return response.json();
}

// Gets one lesson. Returns null if the lesson does not exist
export async function getLesson(id) {
  const response = await fetch(`${BASE_URL}/api/lessons/${id}`);

  if (response.status === 404) {
    return null;
  }
   if (!response.ok) {
    throw new Error("Could not load lesson");
  }

  return response.json();
}
// Gets the user's enrolled courses with progress and next lesson
export async function getMyLearning() {
  const response = await fetch(`${BASE_URL}/api/my-learning`);

  if (!response.ok) {
    throw new Error("Could not load your learning progress");
  }

  return response.json();
}

// Gets the name and email of the test user
export async function getCurrentUser() {
  const response = await fetch(`${BASE_URL}/api/users/me`);

  if (!response.ok) {
    throw new Error("Could not load the user");
  }

  return response.json();
}
