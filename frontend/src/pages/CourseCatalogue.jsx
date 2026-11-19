import { useEffect, useState } from "react";
import { getCourses } from "../services/api";
import PageIntro from "../components/PageIntro";
import CourseCard from "../components/CourseCard";
import "./CourseCatalogue.css";

function CourseCatalogue() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load the courses once the page opens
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

  return (
    <main className="academy">
      <PageIntro
        eyebrow="The Highcharts toolkit, one skill at a time"
        heading="Explore Courses"
        text="Hands-on, practical courses for every skill level."
      />

      {loading && <p className="status-message">Loading courses…</p>}

      {error && (
        <p className="status-message status-message--error">
          Could not load courses.
        </p>
      )}

      <div className="course-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </main>
  );
}

export default CourseCatalogue;
