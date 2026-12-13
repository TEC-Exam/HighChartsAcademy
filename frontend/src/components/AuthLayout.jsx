import "./AuthLayout.css";

// Used on the Create account and Log in pages:
// the form, and a purple panel about the Academy (on the left on desktop).
function AuthLayout({ children }) {
  return (
    <main className="auth-layout">
      <div className="auth-content">{children}</div>

      <aside className="auth-panel" aria-label="About Highcharts Academy">
        <p className="auth-eyebrow">Learn. Build. Visualize.</p>
        <p className="auth-headline">From your first chart to your next big idea.</p>
        <p className="auth-panel-text">
          Practical courses. Real code. Clear progress. Learn Highcharts one useful skill at a time.
        </p>
        <ul className="auth-benefits">
          <li>Hands-on exercises</li>
          <li>At your own pace</li>
        </ul>
      </aside>
    </main>
  );
}

export default AuthLayout;