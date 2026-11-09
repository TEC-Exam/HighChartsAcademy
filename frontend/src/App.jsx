import LoginPage from './pages/LoginPage.jsx';
import CourseCatalogue from "./pages/CourseCatalogue";

function App() {
if (window.location.pathname === '/login') {
    return <LoginPage />;
  }

  return <CourseCatalogue />;
}

export default App;