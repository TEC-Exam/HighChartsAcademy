import "./AuthLayout.css";

/*
 * AuthLayout – the two-column layout from the "Get Started" frames in Figma:
 * a brand panel on the left and the form on the right. On small screens the form comes first.
 */
function AuthLayout({ children }) {
  return (
    <main className="auth-layout">
      <div className="auth-layout__form">{children}</div>

      <aside className="auth-layout__panel" aria-label="About Highcharts Academy">
        <p className="auth-layout__eyebrow">Learn. Build. Visualize.</p>
        <p className="auth-layout__headline">From your first chart to your next big idea.</p>
        <p className="auth-layout__text">
          Practical courses. Real code. Clear progress. Learn Highcharts one useful skill at a time.
        </p>
        <ul className="auth-layout__benefits">
          <li>Hands-on exercises</li>
          <li>At your own pace</li>
        </ul>
      </aside>
    </main>
  );
}

export default AuthLayout;
