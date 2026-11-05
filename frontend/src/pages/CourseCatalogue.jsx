import { useEffect, useState } from "react";
import { getCourses } from "../services/api";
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
      <h1>Highcharts Academy</h1>

      {loading && <p className="status-message">Loading courses…</p>}

      {error && (
        <p className="status-message status-message--error" role="alert">
          Could not load courses.
        </p>
      )}

      {!loading && !error && (
        <section className="course-grid" aria-label="Courses">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </section>
      )}
    </main>
  );
}

export default CourseCatalogue;
