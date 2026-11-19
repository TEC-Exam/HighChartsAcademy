const API_URL = "http://localhost:3000/api/courses";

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

