import LevelTag from "./LevelTag";
import Button from "./Button";
import "./CourseCard.css";

function CourseCard({ course }) {
  // e.g. "Beginner · 1h 30m · 4 modules"
  let details = `${course.level} · ${course.duration}`;
  if (course.moduleCount === 1) {
    details += " · 1 module";
  } else if (course.moduleCount > 1) {
    details += ` · ${course.moduleCount} modules`;
  }

  return (
    <article className="course-card">
      <div className="card-body">
        <LevelTag level={course.level} />
        <h3 className="card-title">{course.title}</h3>
        <p className="card-details">{details}</p>
        <p className="card-description">{course.description}</p>
      </div>
      <Button href={`/courses/${course.id}`} aria-label={`View course: ${course.title}`}>
        View Course
      </Button>
    </article>
  );
}

export default CourseCard;