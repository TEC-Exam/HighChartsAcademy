import { useEffect, useState } from "react";
import { getCourses } from "../services/api";
import FilterSelect from "../components/FilterSelect";
import Button from "../components/Button";
import CourseCard from "../components/CourseCard";
import "./CourseCatalogue.css";

import searchIcon from "../assets/icons/search.svg";
import chevronIcon from "../assets/icons/chevron-down-small.svg";
import recommendationIcon from "../assets/icons/recommendation.svg";

const levels = ["Beginner", "Intermediate", "Advanced"];

const levelOptions = levels.map((level) => ({ value: level, label: level }));

const durationOptions = [
  { value: "short", label: "Under 1h 30m" },
  { value: "medium", label: "1h 30m – 2h" },
  { value: "long", label: "Over 2h" },
];

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "shortest", label: "Shortest first" },
  { value: "longest", label: "Longest first" },
  { value: "level", label: "Level: Beginner first" },
];

// "1h 30m" becomes 90
function toMinutes(duration) {
  let minutes = 0;
  for (const part of duration.split(" ")) {
    if (part.endsWith("h")) minutes += parseInt(part) * 60;
    if (part.endsWith("m")) minutes += parseInt(part);
  }
  return minutes;
}

// "data visualization" becomes "Data Visualization"
function capitalize(text) {
  return text
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function CourseCatalogue() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // A topic can come from the URL after Get started, e.g. /?topic=Dashboards
  const topicFromUrl =
    new URLSearchParams(window.location.search).get("topic") || "";

  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(topicFromUrl);
  const [level, setLevel] = useState("");
  const [duration, setDuration] = useState("");
  const [sort, setSort] = useState("recommended");

  // Load the courses once when the page opens
  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadCourses();
  }, []);

  // The topics that exist in the courses, each one only once
  const topics = [];
  for (const course of courses) {
    if (!topics.includes(course.topic)) {
      topics.push(course.topic);
    }
  }
  topics.sort();
  const topicOptions = topics.map((t) => ({ value: t, label: capitalize(t) }));

  // The courses that match the search and the filters
  const visibleCourses = courses.filter((course) => {
    const text =
      `${course.title} ${course.description} ${course.topic}`.toLowerCase();
    const minutes = toMinutes(course.duration);

    if (query !== "" && !text.includes(query.toLowerCase())) return false;
    if (topic !== "" && course.topic !== topic) return false;
    if (level !== "" && course.level !== level) return false;
    if (duration === "short" && minutes >= 90) return false;
    if (duration === "medium" && (minutes < 90 || minutes > 120)) return false;
    if (duration === "long" && minutes <= 120) return false;
    return true;
  });

  // "recommended" keeps the order from the database
  if (sort === "shortest") {
    visibleCourses.sort(
      (a, b) => toMinutes(a.duration) - toMinutes(b.duration),
    );
  }
  if (sort === "longest") {
    visibleCourses.sort(
      (a, b) => toMinutes(b.duration) - toMinutes(a.duration),
    );
  }
  if (sort === "level") {
    visibleCourses.sort(
      (a, b) => levels.indexOf(a.level) - levels.indexOf(b.level),
    );
  }

  const hasFilters =
    query !== "" || topic !== "" || level !== "" || duration !== "";

  function clearFilters() {
    setQuery("");
    setTopic("");
    setLevel("");
    setDuration("");
  }

  // The text above the results, e.g. "sankey" · Beginner
  const scopeParts = [];
  if (query !== "") scopeParts.push(`"${query}"`);
  if (topic !== "") scopeParts.push(capitalize(topic));
  if (level !== "") scopeParts.push(level);
  if (duration !== "") {
    scopeParts.push(
      durationOptions.find((option) => option.value === duration).label,
    );
  }
  const scope = hasFilters ? scopeParts.join(" · ") : "Self-paced · Hands-on";

    // e.g. "6 courses" or "3 courses found"
  let countText = `${visibleCourses.length} courses`;
  if (visibleCourses.length === 1) {
    countText = "1 course";
  }
  if (hasFilters) {
    countText += " found";
  }

  let introText = "Hands-on, practical courses for every skill level.";
  if (hasFilters && visibleCourses.length > 0) {
    introText = "Courses that match your search and filters.";
  }
  if (hasFilters && visibleCourses.length === 0) {
    introText = "We couldn't find a course for this search yet.";
  }

  return (
    <main className="academy">
      <header className="page-intro">
        <p className="eyebrow">
          {hasFilters ? "Courses / Search" : "The Highcharts toolkit, one skill at a time"}
        </p>
        <h1>{hasFilters ? "Find your next skill" : "Explore Courses"}</h1>
        <p className="intro-text">{introText}</p>
      </header>

      {loading && <p className="status-message">Loading courses…</p>}

      {error && (
        <p className="status-message status-message--error">
          Could not load courses.
        </p>
      )}

      {!loading && !error && (
        <>
          {!hasFilters && (
           <aside className="recommendation" aria-label="Recommendation">
            <img src={recommendationIcon} alt="" className="recommendation-icon" />
            <div className="recommendation-text">
              <a href="/courses/1">Your first chart starts here</a>
              <p>New to Highcharts? Fundamentals takes you from setup to an interactive chart.</p>
            </div>
           </aside>
          )}

          <section
            className="search-and-filters"
            aria-label="Search and filter courses"
          >
            <div className="search-field">
              <label htmlFor="course-search" className="visually-hidden">
                Search courses
              </label>
              <img src={searchIcon} alt="" className="search-icon" />
              <input
                id="course-search"
                type="search"
                placeholder="Search courses"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
             />
            </div>
            <div className="filter-controls">
              <FilterSelect
                id="topic-filter"
                label="Topic"
                value={topic}
                options={topicOptions}
                onChange={setTopic}
              />
              <FilterSelect
                id="level-filter"
                label="Level"
                value={level}
                options={levelOptions}
                onChange={setLevel}
              />
              <FilterSelect
                id="duration-filter"
                label="Duration"
                value={duration}
                options={durationOptions}
                onChange={setDuration}
              />
              {hasFilters && (
                <Button variant="secondary" onClick={clearFilters}>
                  Clear all
                </Button>
              )}
             <div className="sort-select">
               <label htmlFor="sort">Sort:</label>
               <select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}>
                 {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                   {option.label}
                  </option>
              ))}
            </select>
            <img src={chevronIcon} alt="" className="select-chevron" />
           </div>
          </div>
          </section>

          <div className="results-summary">
            <p className="results-count" role="status">
              {countText}
            </p>
            <p className="results-scope">{scope}</p>
          </div>

          <section className="course-section" aria-labelledby="courses-heading">
            {/* Hidden heading so screen readers get the order h1, h2, h3 */}
            <h2 id="courses-heading" className="visually-hidden">
              Courses
            </h2>

            {visibleCourses.length > 0 ? (
              <div className="course-grid">
                {visibleCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">
                   <img src={searchIcon} alt="" />
                </div>
                <h3>No courses match your search</h3>
                <p>Try another search word or remove a filter to see more courses.</p>
                <Button variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              </div>
            )}
          </section>

          {visibleCourses.length > 0 && (
            <p className="catalogue-footnote">
              {hasFilters ? (
                `All ${visibleCourses.length} results shown. Clear filters to explore more courses.`
              ) : (
                <>
                  You're viewing all {courses.length} courses. Not sure where to
                  start? Explore your <a href="/learning-path">Learning Path</a>
                  .
                </>
              )}
            </p>
          )}
        </>
      )}
    </main>
  );
}

export default CourseCatalogue;
