
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/api/courses")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch courses");
        }
        return response.json();
      })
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
          <article className="course-card" key={course.id}>
            <h3>{course.title}</h3>
            <p>Level: {course.level}</p>
            <p>Duration: {course.duration}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

export default App;
