import logoMark from "../assets/icons/logo-mark.svg";
import "./Header.css";

// minimal = only the logo, used on the Get started and log in pages
// step = which step of Get started we are on (1, 2 or 3)
function Header({ path, minimal = false, step }) {
  // "Courses" is active on the catalogue and on every course page
  const onCourses = path === "/" || path.startsWith("/courses");

  return (
    <header className="header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="header-inner">
        <a className="logo" href="/">
          <img src={logoMark} alt="" className="logo-mark" />
          <span className="wordmark">
            <span className="logo-name">
              <strong>Highcharts</strong> Academy
            </span>
            <span className="logo-by">by Highsoft</span>
          </span>
        </a>

        {minimal && step && (
          <span className="header-step">
            <span className="visually-hidden">Step {step} of 3</span>
            <span aria-hidden="true">{step} / 3</span>
          </span>
        )}

        {!minimal && (
          <>
            <nav className="main-nav" aria-label="Main">
              <ul>
                <li>
                  <a href="/" aria-current={onCourses ? "page" : undefined}>
                    Courses
                  </a>
                </li>
                <li>
                  <a
                    href="/learning-path"
                    aria-current={path === "/learning-path" ? "page" : undefined}
                  >
                    Learning Path
                  </a>
                </li>
                <li>
                  <a
                    href="/my-learning"
                    aria-current={path === "/my-learning" ? "page" : undefined}
                  >
                    My Learning
                  </a>
                </li>
              </ul>
            </nav>

            {/* Test user until real login exists */}
            <a
              className="avatar"
              href="/profile"
              aria-label="My profile, signed in as Markus Larsen"
              aria-current={path === "/profile" ? "page" : undefined}
            >
              ML
            </a>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;