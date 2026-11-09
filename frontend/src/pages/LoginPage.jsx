import AuthLayout from "../components/AuthLayout";
import TextField from "../components/TextField";
import Button from "../components/Button";

/*
 * Log in – same layout and components as Create account.
 * The MVP has no real login yet (see docs/decisions.md, ADR 006): nothing is sent or stored.
 */
export default function LoginPage() {
  function handleSubmit(event) {
    event.preventDefault();
    window.location.href = "/";
  }

  return (
    <AuthLayout>
      <header className="auth-heading">
        <h1 className="auth-heading__title">Log in</h1>
        <p className="auth-heading__text">Welcome back! Continue where you left off.</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit}>
        <TextField
          id="login-email"
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          required
        />
        <TextField
          id="login-password"
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        <Button type="submit">Log in</Button>
      </form>

      <p className="auth-footer">
        New to Highcharts Academy? <a href="/get-started">Create an account</a>
      </p>
    </AuthLayout>
  );
}
