import Header from "./components/Header";
import Footer from "./components/Footer";
import CourseCatalogue from "./pages/CourseCatalogue";
import CourseDetails from "./pages/CourseDetails";
import CreateAccountPage from "./pages/CreateAccountPage";
import LoginPage from "./pages/LoginPage";
import RoleSelectionPage from "./pages/RoleSelectionPage";
import InterestsPage from "./pages/InterestsPage";
import ComingSoon from "./pages/ComingSoon";

/*
 * Simple routing based on the URL path:
 *   /               → course catalogue
 *   /courses/:id    → course details
 *   /get-started    → create account (step 1 of 3)
 *   /get-started/role → choose role (step 2 of 3)
 *   /get-started/interests → choose interests (step 3 of 3)
 *   /login          → log in
 *   /courses/:id/lessons/:lessonId → lesson reader (coming soon)
 *   /learning-path, /my-learning → coming soon
 * Links are normal <a href>, so the browser loads the new page.
 * When we need more pages we can switch to React Router (see docs/decisions.md).
 */
function getPage(path) {
  const courseMatch = path.match(/^\/courses\/(\d+)\/?$/);

  if (path === "/get-started") return <CreateAccountPage />;
  if (path === "/get-started/role") return <RoleSelectionPage />;
  if (path === "/get-started/interests") return <InterestsPage />;
  if (path === "/login") return <LoginPage />;
  if (path === "/learning-path") return <ComingSoon title="Learning Path" />;
  if (path === "/my-learning") return <ComingSoon title="My Learning" />;
  if (/^\/courses\/\d+\/lessons\/\d+\/?$/.test(path)) return <ComingSoon title="Lesson" />;
  if (courseMatch) return <CourseDetails courseId={courseMatch[1]} />;
  return <CourseCatalogue />;
}

function App() {
  const path = window.location.pathname;
  const isAuthPage = path === "/login" || path.startsWith("/get-started");
  const steps = { "/get-started": 1, "/get-started/role": 2, "/get-started/interests": 3 };

  return (
    <>
      <Header path={path} minimal={isAuthPage} step={steps[path]} />
      {/* Target for the "Skip to main content" link */}
      <div id="main-content" tabIndex={-1}>
        {getPage(path)}
      </div>
      <Footer />
    </>
  );
}

export default App;
