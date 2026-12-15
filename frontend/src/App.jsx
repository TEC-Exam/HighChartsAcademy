import Header from "./components/Header";
import Footer from "./components/Footer";
import CourseCatalogue from "./pages/CourseCatalogue";
import CourseDetails from "./pages/CourseDetails";
import CreateAccountPage from "./pages/CreateAccountPage";
import LoginPage from "./pages/LoginPage";
import RoleSelectionPage from "./pages/RoleSelectionPage";
import InterestsPage from "./pages/InterestsPage";
import ComingSoon from "./pages/ComingSoon";
import LessonCompletion from "./pages/LessonCompletion";
import LessonReader from "./pages/LessonReader";
import LearningPath from "./pages/LearningPath";
import ProfilePage from "./pages/ProfilePage";

// Use the colour mode the user chose on the profile page
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.dataset.theme = savedTheme;
}

// Chooses which page to show based on the URL
function getPage(path) {
  // "/courses/3" becomes ["", "courses", "3"]
  const parts = path.split("/");

  if (path === "/get-started") return <CreateAccountPage />;
  if (path === "/get-started/role") return <RoleSelectionPage />;
  if (path === "/get-started/interests") return <InterestsPage />;
  if (path === "/edit-interests") return <InterestsPage editMode={true} />;
  if (path === "/login") return <LoginPage />;
  if (path === "/learning-path") return <LearningPath />;
  if (path === "/my-learning") return <ComingSoon title="My Learning" />;
  if (path === "/profile") return <ProfilePage />;

  // "/courses/1/lessons/3/complete" becomes ["", "courses", "1", "lessons", "3", "complete"]
  if (parts[1] === "courses" && parts[3] === "lessons" && parts[5] === "complete") {
    return <LessonCompletion courseId={parts[2]} lessonId={parts[4]} />;
  }

  if (parts[1] === "courses" && parts[3] === "lessons") {
    return <LessonReader courseId={parts[2]} lessonId={parts[4]} />;
  }

  if (parts[1] === "courses" && parts[2]) {
    return <CourseDetails courseId={parts[2]} />;
  }

  return <CourseCatalogue />;
}

function App() {
  const path = window.location.pathname;
  const isAuthPage = path === "/login" || path.startsWith("/get-started");

  // Which step of Get started we are on
  const steps = {
    "/get-started": 1,
    "/get-started/role": 2,
    "/get-started/interests": 3,
  };

  return (
    <>
      <Header path={path} minimal={isAuthPage} step={steps[path]} />
      <div id="main-content" tabIndex={-1}>
        {getPage(path)}
      </div>
      <Footer />
    </>
  );
}

export default App;