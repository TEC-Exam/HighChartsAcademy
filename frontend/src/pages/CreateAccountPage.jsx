import AuthLayout from "../components/AuthLayout";
import TextField from "../components/TextField";
import Checkbox from "../components/Checkbox";
import Button from "../components/Button";

/*
 * Create account – matches "Get Started / Create account" in Figma (step 1 of 3).
 * The MVP has no real accounts yet (see docs/decisions.md, ADR 006): nothing is sent or stored.
 * When the form is valid we continue to step 2 (choose role).
 */
function CreateAccountPage() {
  function handleSubmit(event) {
    event.preventDefault();
    window.location.href = "/get-started/role";
  }

  return (
    <AuthLayout>
      <header className="auth-heading">
        <p className="auth-heading__step">Step 1 of 3 · Account</p>
        <h1 className="auth-heading__title">Create your account</h1>
        <p className="auth-heading__text">Start learning Highcharts in a few minutes.</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit}>
        <TextField
          id="signup-email"
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <TextField
          id="signup-password"
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          hint="Use at least 12 characters, including a number."
          minLength={12}
          pattern="(?=.*\d).{12,}"
          required
        />
        <Checkbox id="signup-terms" name="terms" required>
          I agree to the <a href="/terms">Terms of Service</a>.
        </Checkbox>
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
