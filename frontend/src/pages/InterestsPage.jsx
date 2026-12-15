import { useEffect, useState } from "react";
import { getCourses, getOnboardingOptions } from "../services/api";
import ChoiceCard from "../components/ChoiceCard";
import Button from "../components/Button";
import arrowIcon from "../assets/icons/arrow-right.svg";
import "./Onboarding.css";

// Get started, step 3 of 3: choose interests.
// The choices are only kept in this browser tab (sessionStorage). Nothing is sent to the server.
function InterestsPage({ editMode = false }) {
  const [interests, setInterests] = useState([]);
  const [roles, setRoles] = useState([]);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState(false);
  const [chosen, setChosen] = useState(JSON.parse(sessionStorage.getItem("interests")) || []);

  // Load the interests, roles and courses when the page opens
  useEffect(() => {
    async function loadData() {
      try {
        const options = await getOnboardingOptions();
        setInterests(options.interests);
        setRoles(options.roles);
      } catch {
        setError(true);
      }

      try {
        setCourses(await getCourses());
      } catch {
        // The course suggestions are optional, so the page still works without them
      }
    }
    loadData();
  }, []);

  function toggleInterest(event) {
    const value = event.target.value;
    let next;
    if (event.target.checked) {
      next = [...chosen, value];
    } else {
      next = chosen.filter((interest) => interest !== value);
    }
    setChosen(next);
    sessionStorage.setItem("interests", JSON.stringify(next));
  }

  // The course topics that belong to the chosen interests
  const topics = [];
  for (const interest of interests) {
    if (chosen.includes(interest.value)) {
      topics.push(interest.topic);
    }
  }

  // Suggest the first two courses with one of these topics
  const suggestions = courses.filter((course) => topics.includes(course.topic)).slice(0, 2);

  // The role chosen in step 2, if any
  const role = roles.find((r) => r.value === sessionStorage.getItem("role"));

  let tipTitle = "A practical start";
  if (role) {
    tipTitle += ` for ${role.label.toLowerCase()}s`;
  }

  let tipText = "";
  if (suggestions.length > 0) {
    const topicWord = chosen.length === 1 ? "topic" : "topics";
    tipText = `Based on your ${chosen.length} selected ${topicWord}, start with ${suggestions[0].title}`;
    if (suggestions.length > 1) {
      tipText += `, then explore ${suggestions[1].title}`;
    }
    tipText += ".";
  }

  // "Show courses" opens the catalogue filtered on the first chosen topic
  let coursesHref = "/";
  if (topics.length > 0) {
    coursesHref = `/?topic=${topics[0]}`;
  }

  return (
    <main className="academy">
      <header className="onboarding-intro">
        <p className="eyebrow">
          {editMode ? "Your interests" : "Step 3 of 3 · Your interests"}
        </p>

        <h1>
          {editMode ? "Edit your interests" : "What would you like to learn?"}
        </h1>

        <p className="onboarding-text">
          Pick a few topics, you can change this anytime.
        </p>

        {!editMode && (
          <ol className="step-progress" aria-label="Progress">
            <li className="done">✓ Account</li>
            <li className="done">✓ Your role</li>
            <li className="done" aria-current="step">
              ✓ Interests
            </li>
          </ol>
        )}
      </header>

      {error && (
        <p className="status-message error">Could not load the interests.</p>
      )}

      <fieldset className="choices">
        <legend className="visually-hidden">Choose your interests</legend>
        <div className="choice-grid">
          {interests.map((interest) => (
            <ChoiceCard
              key={interest.value}
              type="checkbox"
              name="interests"
              value={interest.value}
              checked={chosen.includes(interest.value)}
              onChange={toggleInterest}
              icon={interest.icon}
              title={interest.label}
              layout="row"
            />
          ))}
        </div>
      </fieldset>

      <div role="status">
        {tipText && (
          <section className="tip" aria-label="Suggested courses">
            <p className="tip-title">{tipTitle}</p>
            <p className="tip-text">{tipText}</p>
          </section>
        )}
      </div>

      <div className="onboarding-actions">
        {editMode ? (
          <Button href="/learning-path">
            Done
          </Button>
        ) : (
          <>
            <Button href="/get-started/role" variant="secondary">
              Back
            </Button>
            <Button href={coursesHref}>
              <img src={arrowIcon} alt="" />
              Show courses
            </Button>
          </>
        )}
      </div>
    </main>
  );
}

export default InterestsPage;