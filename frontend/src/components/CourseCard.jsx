import LevelTag from "./LevelTag";
import Button from "./Button";
import "./CourseCard.css";

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <div className="course-card__body">
        <LevelTag level={course.level} />
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__details">
          {course.level} · {course.duration}
          {course.moduleCount > 0 && ` · ${course.moduleCount} ${course.moduleCount === 1 ? "module" : "modules"}`}
        </p>
        <p className="course-card__description">{course.description}</p>
      </div>
      <Button href={`/courses/${course.id}`} aria-label={`View course: ${course.title}`}>
        View Course
      </Button>
    </article>
  );
}

export default CourseCard;
