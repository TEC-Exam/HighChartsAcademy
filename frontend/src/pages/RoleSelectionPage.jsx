import { useState } from "react";
import StepProgress from "../components/StepProgress";
import ChoiceCard from "../components/ChoiceCard";
import Button from "../components/Button";
import { ROLES, loadOnboarding, saveOnboarding } from "../utils/onboarding";
import "./Onboarding.css";
import arrowIcon from "../assets/icons/arrow-right.svg";

/* Get started, step 2 of 3 – matches "Role Selection" in Figma. */
function RoleSelectionPage() {
  const [data, setData] = useState(loadOnboarding);
  const selected = ROLES.find((role) => role.value === data.role);

  function chooseRole(event) {
    const next = { ...data, role: event.target.value };
    setData(next);
    saveOnboarding(next);
  }

  return (
    <main className="academy">
      <header className="onboarding__intro">
        <p className="onboarding__eyebrow">Step 2 of 3 · Your role</p>
        <h1 className="onboarding__heading">Let’s personalize your learning</h1>
        <p className="onboarding__text">What best describes you? We’ll suggest a useful place to start.</p>
        <StepProgress current={2} />
      </header>

      <fieldset className="onboarding__choices">
        <legend className="visually-hidden">Choose your role</legend>
        <div className="onboarding__grid onboarding__grid--roles">
          {ROLES.map((role) => (
            <ChoiceCard
              key={role.value}
              type="radio"
              name="role"
              value={role.value}
              checked={data.role === role.value}
              onChange={chooseRole}
              icon={role.icon}
              title={role.label}
              description={role.description}
            />
          ))}
        </div>
      </fieldset>

      <p className="onboarding__selected" aria-live="polite">
        {selected
          ? `Selected: ${selected.label}. You can change your role later in your profile.`
          : "Choose the role that fits you best, or skip this step."}
      </p>

      <div className="onboarding__actions">
        <Button href="/get-started" variant="secondary">
          Back
        </Button>
        <div className="onboarding__forward">
          <a className="onboarding__skip" href="/get-started/interests">
            Skip for now
          </a>
          <Button href="/get-started/interests">
            <img src={arrowIcon} alt="" />Continue
          </Button>
        </div>
      </div>
    </main>
  );
}

export default RoleSelectionPage;
