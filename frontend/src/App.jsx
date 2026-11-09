import CourseCatalogue from "./pages/CourseCatalogue";
import CourseDetails from "./pages/CourseDetails";
import CreateAccountPage from "./pages/CreateAccountPage";
import LoginPage from "./pages/LoginPage";

/*
 * Simple routing based on the URL path:
 *   /              → course catalogue
 *   /courses/:id   → course details
 *   /get-started   → create account
 *   /login         → log in
 * Links are normal <a href>, so the browser loads the new page.
 * When we need more pages we can switch to React Router (see docs/decisions.md).
 */
function App() {
  const path = window.location.pathname;
  const courseMatch = path.match(/^\/courses\/(\d+)\/?$/);

  if (path === "/get-started") {
    return <CreateAccountPage />;
  }

  if (path === "/login") {
    return <LoginPage />;
  }

  if (courseMatch) {
    return <CourseDetails courseId={courseMatch[1]} />;
  }

  return <CourseCatalogue />;
}

export default App;
