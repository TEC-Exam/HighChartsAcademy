import { useEffect, useState } from "react";
import { getOnboardingOptions } from "../services/api";
import ChoiceCard from "../components/ChoiceCard";
import Button from "../components/Button";
import arrowIcon from "../assets/icons/arrow-right.svg";
import "./Onboarding.css";

// Get started, step 2 of 3: choose a role.
// The choice is only kept in this browser tab (sessionStorage). Nothing is sent to the server.
function RoleSelectionPage() {
  const [roles, setRoles] = useState([]);
  const [error, setError] = useState(false);
  const [role, setRole] = useState(sessionStorage.getItem("role") || "");

  // Load the roles from the database when the page opens
  useEffect(() => {
    async function loadRoles() {
      try {
        const data = await getOnboardingOptions();
        setRoles(data.roles);
      } catch {
        setError(true);
      }
    }
    loadRoles();
  }, []);

  function chooseRole(event) {
    setRole(event.target.value);
    sessionStorage.setItem("role", event.target.value);
  }

  const selected = roles.find((r) => r.value === role);

  return (
    <main className="academy">
      <header className="onboarding-intro">
        <p className="eyebrow">Step 2 of 3 · Your role</p>
        <h1>Let's personalize your learning</h1>
        <p className="onboarding-text">
          What best describes you? We'll suggest a useful place to start.
        </p>
        <ol className="step-progress" aria-label="Progress">
          <li className="done">✓ Account</li>
          <li className="done" aria-current="step">
            ✓ Your role
          </li>
          <li>03 Interests</li>
        </ol>
      </header>

      {error && (
        <p className="status-message status-message--error">Could not load the roles.</p>
      )}

      <fieldset className="choices">
        <legend className="visually-hidden">Choose your role</legend>
        <div className="choice-grid roles">
          {roles.map((r) => (
            <ChoiceCard
              key={r.value}
              type="radio"
              name="role"
              value={r.value}
              checked={role === r.value}
              onChange={chooseRole}
              icon={r.icon}
              title={r.label}
              description={r.description}
              layout="tile"
            />
          ))}
        </div>
      </fieldset>

      <p className="selected-text" role="status">
        {selected
          ? `Selected: ${selected.label}. You can change your role later in your profile.`
          : "Choose the role that fits you best, or skip this step."}
      </p>

      <div className="onboarding-actions">
        <Button href="/get-started" variant="secondary">
          Back
        </Button>
        <div className="onboarding-forward">
          <a className="skip-step" href="/get-started/interests">
            Skip for now
          </a>
          <Button href="/get-started/interests">
            <img src={arrowIcon} alt="" />
            Continue
          </Button>
        </div>
      </div>
    </main>
  );
}

export default RoleSelectionPage;