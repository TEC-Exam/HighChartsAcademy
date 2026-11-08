import { useEffect, useState } from "react";
import { getCourses } from "../services/api";
import PageIntro from "../components/PageIntro";
import CourseCard from "../components/CourseCard";
import "./CourseCatalogue.css";

function CourseCatalogue() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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
        <section className="course-section" aria-labelledby="courses-heading">
          {/* Hidden h2 keeps the heading order h1 → h2 → h3 for screen readers */}
          <h2 id="courses-heading" className="visually-hidden">
            Courses
          </h2>
          <div className="course-grid">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default CourseCatalogue;
