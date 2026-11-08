import { useEffect, useMemo, useState } from "react";
import { getCourses } from "../services/api";
import PageIntro from "../components/PageIntro";
import SearchField from "../components/SearchField";
import FilterSelect from "../components/FilterSelect";
import Button from "../components/Button";
import ResultsSummary from "../components/ResultsSummary";
import CourseCard from "../components/CourseCard";
import EmptyState from "../components/EmptyState";
import "./CourseCatalogue.css";

const LEVEL_OPTIONS = [
  { value: "Beginner", label: "Beginner" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Advanced", label: "Advanced" },
];

/* Returns true when the course matches the search text and the chosen level. */
function matchesFilters(course, query, level) {
  const search = query.trim().toLowerCase();
  const text = `${course.title} ${course.description} ${course.topic}`.toLowerCase();

  const matchesSearch = search === "" || text.includes(search);
  const matchesLevel = level === "" || course.level === level;

  return matchesSearch && matchesLevel;
}

function CourseCatalogue() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter state – what the user has typed and chosen
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("");

  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Only recalculate the list when the courses or the filters change
  const visibleCourses = useMemo(
    () => courses.filter((course) => matchesFilters(course, query, level)),
    [courses, query, level]
  );

  const hasFilters = query.trim() !== "" || level !== "";
  const scope = [query.trim() && `“${query.trim()}”`, level].filter(Boolean).join(" · ");

  function clearFilters() {
    setQuery("");
    setLevel("");
  }

  return (
    <main className="academy">
      <PageIntro
        eyebrow="The Highcharts toolkit, one skill at a time"
        heading="Explore Courses"
        text="Hands-on, practical courses for every skill level."
      />

      {loading && <p className="status-message">Loading courses…</p>}

      {error && (
        <p className="status-message status-message--error" role="alert">
          Could not load courses.
        </p>
      )}

      {!loading && !error && (
        <>
          <section className="search-and-filters" aria-label="Search and filter courses">
            <SearchField value={query} onChange={setQuery} />
            <div className="filter-controls">
              <FilterSelect
                id="level-filter"
                label="Level"
                value={level}
                options={LEVEL_OPTIONS}
                onChange={setLevel}
              />
              {hasFilters && (
                <Button variant="secondary" onClick={clearFilters}>
                  Clear all
                </Button>
              )}
            </div>
          </section>

          <ResultsSummary count={visibleCourses.length} scope={scope || "Self-paced · Hands-on"} />

          <section className="course-section" aria-labelledby="courses-heading">
            {/* Hidden h2 keeps the heading order h1 → h2 → h3 for screen readers */}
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
              <EmptyState
                title="No courses match your search"
                text="Try another search word or remove a filter to see more courses."
                actionLabel="Clear filters"
                onAction={clearFilters}
              />
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default CourseCatalogue;
