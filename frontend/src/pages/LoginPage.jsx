import AuthLayout from "../components/AuthLayout";
import Button from "../components/Button";

// Log in. Nothing is checked or saved: we only use one test user for now.
function LoginPage() {
  function handleSubmit(event) {
    event.preventDefault();
    window.location.href = "/";
  }

  return (
    <AuthLayout>
      <header className="auth-heading">
        <h1>Log in</h1>
        <p className="auth-intro">Welcome back! Continue where you left off.</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input id="login-email" name="email" type="email" autoComplete="username" required />
        </div>

        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </div>

        <Button type="submit">Log in</Button>
      </form>

      <p className="auth-footer">
        New to Highcharts Academy? <a href="/get-started">Create an account</a>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;