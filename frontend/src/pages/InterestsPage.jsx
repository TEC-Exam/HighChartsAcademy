import { useEffect, useState } from "react";
import { getCourses } from "../services/api";
import StepProgress from "../components/StepProgress";
import ChoiceCard from "../components/ChoiceCard";
import Button from "../components/Button";
import { INTERESTS, ROLES, loadOnboarding, recommendCourses, saveOnboarding } from "../utils/onboarding";
import "./Onboarding.css";

/* Get started, step 3 of 3 – matches "Learning Interests" in Figma. */
function InterestsPage() {
  const [data, setData] = useState(loadOnboarding);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getCourses()
      .then(setCourses)
      .catch(() => setCourses([])); // the tip is optional, so the page still works without it
  }, []);

  function toggleInterest(event) {
    const { value, checked } = event.target;
    const interests = checked
      ? [...data.interests, value]
      : data.interests.filter((interest) => interest !== value);
    const next = { ...data, interests };
    setData(next);
    saveOnboarding(next);
  }

  const role = ROLES.find((r) => r.value === data.role);
  const suggestions = recommendCourses(courses, data.interests);
  const firstTopic = INTERESTS.find((i) => data.interests.includes(i.value))?.topic;
  const coursesHref = firstTopic ? `/?topic=${encodeURIComponent(firstTopic)}` : "/";
  const count = data.interests.length;

  return (
    <main className="academy">
      <header className="onboarding__intro">
        <p className="onboarding__eyebrow">Step 3 of 3 · Your interests</p>
        <h1 className="onboarding__heading">What would you like to learn?</h1>
        <p className="onboarding__text">Pick a few topics, you can change this anytime.</p>
        <StepProgress current={3} />
      </header>

      <fieldset className="onboarding__choices">
        <legend className="visually-hidden">Choose your interests</legend>
        <div className="onboarding__grid">
          {INTERESTS.map((interest) => (
            <ChoiceCard
              key={interest.value}
              type="checkbox"
              name="interests"
              value={interest.value}
              checked={data.interests.includes(interest.value)}
              onChange={toggleInterest}
              icon={interest.icon}
              title={interest.label}
              layout="row"
            />
          ))}
        </div>
      </fieldset>

      <div aria-live="polite">
        {suggestions.length > 0 && (
          <section className="onboarding__tip" aria-label="Suggested courses">
            <p className="onboarding__tip-title">
              A practical start{role ? ` for ${role.label.toLowerCase()}s` : ""}
            </p>
            <p className="onboarding__tip-text">
              Based on your {count} selected {count === 1 ? "topic" : "topics"}, start with {suggestions[0].title}
              {suggestions[1] ? `, then explore ${suggestions[1].title}` : ""}.
            </p>
          </section>
        )}
      </div>

      <div className="onboarding__actions">
        <Button href="/get-started/role" variant="secondary">
          Back
        </Button>
        <Button href={coursesHref} showIcon>
          Show courses
        </Button>
      </div>
    </main>
  );
}

export default InterestsPage;
