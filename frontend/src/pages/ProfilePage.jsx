import { useEffect, useState } from "react";
import { getCurrentUser, getOnboardingOptions } from "../services/api";
import Button from "../components/Button";
import "./ProfilePage.css";

// Changes between light mode, dark mode and the computer's own setting
function applyTheme(theme) {
  if (theme === "default") {
    delete document.documentElement.dataset.theme;
    localStorage.removeItem("theme");
  } else {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }
}

// My Profile (Settings in Figma)
function ProfilePage() {
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [interests, setInterests] = useState([]);
  const [error, setError] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "default");

  // Load the user and the Get started choices when the page opens
  useEffect(() => {
    async function loadData() {
      try {
        setUser(await getCurrentUser());
        const options = await getOnboardingOptions();
        setRoles(options.roles);
        setInterests(options.interests);
      } catch {
        setError(true);
      }
    }
    loadData();
  }, []);

  function chooseTheme(event) {
    setTheme(event.target.value);
    applyTheme(event.target.value);
  }

  // The choices from Get started are kept in this browser tab
  const role = roles.find((r) => r.value === sessionStorage.getItem("role"));
  const chosen = JSON.parse(sessionStorage.getItem("interests")) || [];
  const chosenInterests = interests.filter((i) => chosen.includes(i.value));

  // "Markus Larsen" becomes "ML"
  let initials = "";
  if (user) {
    initials = user.name
      .split(" ")
      .map((word) => word[0])
      .join("");
  }

  return (
    <main className="academy">
      <header className="page-intro">
        <p className="eyebrow">Settings</p>
        <h1>My profile</h1>
        <p className="intro-text">Manage your account, learning preferences and settings.</p>
      </header>

      {error && (
        <p className="status-message error" role="alert">
          Could not load your profile.
        </p>
      )}

      {user && (
        <section className="profile-card" aria-labelledby="info-heading">
          <span className="profile-avatar" aria-hidden="true">
            {initials}
          </span>
          <div className="profile-content">
            <h2 id="info-heading">Profile information</h2>
            <dl className="profile-details">
              <div>
                <dt>Full name</dt>
                <dd>{user.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
            </dl>
          </div>
        </section>
      )}

      <section className="profile-card" aria-labelledby="preferences-heading">
        <div className="profile-content">
          <h2 id="preferences-heading">Learning preferences</h2>
          <p>Update your role and your preferences to get more relevant course recommendations.</p>
          <dl className="profile-details">
            <div>
              <dt>Your role</dt>
              <dd>{role ? role.label : "Not chosen yet"}</dd>
            </div>
            <div>
              <dt>Learning interests</dt>
              <dd>
                {chosenInterests.length > 0
                  ? chosenInterests.map((i) => (
                      <span key={i.value} className="profile-tag">
                        {i.label}
                      </span>
                    ))
                  : "Not chosen yet"}
              </dd>
            </div>
          </dl>
          <Button href="/get-started/role" variant="secondary">
            Edit
          </Button>
        </div>
      </section>

      <section className="profile-card" aria-labelledby="appearance-heading">
        <div className="profile-content">
          <h2 id="appearance-heading">Appearance</h2>
          <p>Choose how Highcharts Academy looks for you.</p>
          <fieldset className="mode-choices">
            <legend className="visually-hidden">Colour mode</legend>
            <label className="mode-choice">
              <input type="radio" name="theme" value="light" checked={theme === "light"} onChange={chooseTheme} />
              Light mode
            </label>
            <label className="mode-choice">
              <input type="radio" name="theme" value="dark" checked={theme === "dark"} onChange={chooseTheme} />
              Dark mode
            </label>
            <label className="mode-choice">
              <input type="radio" name="theme" value="default" checked={theme === "default"} onChange={chooseTheme} />
              Default
            </label>
          </fieldset>
        </div>
      </section>
    </main>
  );
}

export default ProfilePage;

