import CourseCatalogue from "./pages/CourseCatalogue";
import CourseDetails from "./pages/CourseDetails";

/*
 * Simple routing based on the URL path:
 *   /             → course catalogue
 *   /courses/:id  → course details
 * Links are normal <a href>, so the browser loads the new page.
 * When we need more pages we can switch to React Router (see docs/decisions.md).
 */
function App() {
  const match = window.location.pathname.match(/^\/courses\/(\d+)\/?$/);

  if (match) {
    return <CourseDetails courseId={match[1]} />;
  }

  return <CourseCatalogue />;
}

export default App;
