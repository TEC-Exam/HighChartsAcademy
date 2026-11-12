import "./Header.css";

const NAV_ITEMS = [
  { label: "Courses", href: "/" },
  { label: "Learning Path", href: "/learning-path" },
  { label: "My Learning", href: "/my-learning" },
];

// "Courses" is also active on a course details page (/courses/1)
function isActive(href, path) {
  if (href === "/") return path === "/" || path.startsWith("/courses");
  return path.startsWith(href);
}

/*
 * Header – matches "Academy Header" (Desktop Nav / Tablet Nav / Mobile Nav) and "Main Navigation" in Figma.
 * minimal = only the logo (used on the log in / Get started pages, like the Get Started frames).
 * step = shows "2 / 3" on the right during Get started.
 */
function Header({ path, minimal = false, step }) {
  return (
    <header className="header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="header__inner">
        <a className="header__logo" href="/" aria-label="Highcharts Academy, go to courses">
          <svg className="header__mark" viewBox="0 0 26 28" aria-hidden="true">
            <path d="M0 21L8 10L15 16L26 0V28H0V21Z" />
          </svg>
          <span className="header__wordmark" aria-hidden="true">
            <span className="header__name">
              <strong>Highcharts</strong> Academy
            </span>
            <span className="header__by">by Highsoft</span>
          </span>
        </a>

        {minimal && step && (
          <span className="header__step" aria-label={`Step ${step} of 3`}>
            {step} / 3
          </span>
        )}

        {!minimal && (
          <>
            <nav className="header__nav" aria-label="Main">
              <ul className="header__nav-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      className="header__nav-link"
                      href={item.href}
                      aria-current={isActive(item.href, path) ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Test user until real login exists (docs/decisions.md, ADR 006) */}
            <span className="header__avatar" role="img" aria-label="Signed in as Markus">
              ML
            </span>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
