import { useEffect, useMemo, useState } from "react";
import { getCourses } from "../services/api";
import PageIntro from "../components/PageIntro";
import RecommendationBanner from "../components/RecommendationBanner";
import SearchField from "../components/SearchField";
import FilterSelect from "../components/FilterSelect";
import SortSelect from "../components/SortSelect";
import Button from "../components/Button";
import ResultsSummary from "../components/ResultsSummary";
import CourseCard from "../components/CourseCard";
import EmptyState from "../components/EmptyState";
import {
  DURATION_OPTIONS,
  LEVEL_OPTIONS,
  SORT_OPTIONS,
  matchesFilters,
  sortCourses,
  toTitleCase,
  topicOptions,
} from "../utils/courseFilters";
import "./CourseCatalogue.css";

const NO_FILTERS = { query: "", topic: "", level: "", duration: "" };

// A topic can come from the URL, e.g. /?topic=Dashboards after Get started step 3
function filtersFromUrl() {
  const topic = new URLSearchParams(window.location.search).get("topic") ?? "";
  return { ...NO_FILTERS, topic };
}

/*
 * Course catalogue – matches "Course Catalogue", "Filtered Results" and "No Results" in Figma.
 * They are the same page: the intro text changes when the user searches or filters.
 */
function CourseCatalogue() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // What the user has typed, chosen and how the list is sorted
  const [filters, setFilters] = useState(filtersFromUrl);
  const [sort, setSort] = useState("recommended");

  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Only recalculate when the courses, filters or sorting change
  const visibleCourses = useMemo(
    () => sortCourses(courses.filter((course) => matchesFilters(course, filters)), sort),
    [courses, filters, sort]
  );

  const topics = useMemo(() => topicOptions(courses), [courses]);

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  function clearFilters() {
    setFilters(NO_FILTERS);
  }

  const hasFilters = Object.values(filters).some((value) => value.trim() !== "");
  const durationLabel = DURATION_OPTIONS.find((option) => option.value === filters.duration)?.label;
  const scope = [filters.query.trim() && `“${filters.query.trim()}”`, toTitleCase(filters.topic), filters.level, durationLabel]
    .filter(Boolean)
    .join(" · ");

  const intro = !hasFilters
    ? {
        eyebrow: "The Highcharts toolkit, one skill at a time",
        heading: "Explore Courses",
        text: "Hands-on, practical courses for every skill level.",
      }
    : {
        eyebrow: "Courses / Search",
        heading: "Find your next skill",
        text:
          visibleCourses.length > 0
            ? "Courses that match your search and filters."
            : "We couldn’t find a course for this search yet.",
      };

  return (
    <main className="academy">
      <PageIntro eyebrow={intro.eyebrow} heading={intro.heading} text={intro.text} />

      {loading && <p className="status-message">Loading courses…</p>}

      {error && (
        <p className="status-message status-message--error" role="alert">
          Could not load courses.
        </p>
      )}

      {!loading && !error && (
        <>
          {!hasFilters && (
            <RecommendationBanner
              title="Your first chart starts here"
              text="New to Highcharts? Fundamentals takes you from setup to an interactive chart."
              href="/courses/1"
            />
          )}

          <section className="search-and-filters" aria-label="Search and filter courses">
            <SearchField value={filters.query} onChange={(value) => updateFilter("query", value)} />
            <div className="filter-controls">
              <FilterSelect
                id="topic-filter"
                label="Topic"
                value={filters.topic}
                options={topics}
                onChange={(value) => updateFilter("topic", value)}
              />
              <FilterSelect
                id="level-filter"
                label="Level"
                value={filters.level}
                options={LEVEL_OPTIONS}
                onChange={(value) => updateFilter("level", value)}
              />
              <FilterSelect
                id="duration-filter"
                label="Duration"
                value={filters.duration}
                options={DURATION_OPTIONS}
                onChange={(value) => updateFilter("duration", value)}
              />
              {hasFilters && (
                <Button variant="secondary" onClick={clearFilters}>
                  Clear all
                </Button>
              )}
              <SortSelect id="sort" value={sort} options={SORT_OPTIONS} onChange={setSort} />
            </div>
          </section>

          <ResultsSummary
            count={visibleCourses.length}
            scope={scope || "Self-paced · Hands-on"}
            found={hasFilters}
          />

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

          {visibleCourses.length > 0 && (
            <p className="catalogue-footnote">
              {hasFilters ? (
                `All ${visibleCourses.length} results shown. Clear filters to explore more courses.`
              ) : (
                <>
                  You’re viewing all {courses.length} courses. Not sure where to start? Explore your{" "}
                  <a href="/learning-path">Learning Path</a>.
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
