import AuthLayout from "../components/AuthLayout";
import Button from "../components/Button";

// Step 1 of Get started. Nothing is saved: we only use one test user for now.
function CreateAccountPage() {
  function handleSubmit(event) {
    event.preventDefault();
    window.location.href = "/get-started/role";
  }

  return (
    <AuthLayout>
      <header className="auth-heading">
        <p className="auth-step">Step 1 of 3 · Account</p>
        <h1>Create your account</h1>
        <p className="auth-intro">Start learning Highcharts in a few minutes.</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="signup-email">Email</label>
          <input id="signup-email" name="email" type="email" autoComplete="email" required />
        </div>

        <div className="field">
          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={12}
            aria-describedby="password-hint"
            required
          />
          <p className="hint" id="password-hint">
            Use at least 12 characters.
          </p>
        </div>

        <div className="terms">
          <input id="signup-terms" name="terms" type="checkbox" required />
          <label htmlFor="signup-terms">
            I agree to the <a href="/terms">Terms of Service</a>.
          </label>
        </div>

        <Button type="submit">Create account</Button>
      </form>

      <p className="auth-footer">
        Already have an account? <a href="/login">Log in</a>
      </p>
      <p className="auth-footer">
        We only store your email and progress. Read the <a href="/privacy">Privacy Policy</a>.
      </p>
    </AuthLayout>
  );
}

export default CreateAccountPage;