import { useEffect, useState } from "react";
import { getCourses } from "../services/api";
import CourseCard from "../components/CourseCard";

function CourseCatalogue() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data))
      .catch(() => setError("Could not load courses."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="academy">
      <h1>Highcharts Academy</h1>
      <p>Explore our courses and start learning.</p>

      <h2>Available Courses</h2>

      {loading && <p>Loading courses...</p>}
      {error && <p role="alert">{error}</p>}

      <div className="course-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </main>
  );
}

export default CourseCatalogue;