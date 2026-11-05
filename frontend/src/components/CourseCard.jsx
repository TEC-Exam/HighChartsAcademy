import "./CourseCard.css";

function CourseCard({ course }) {
  const levelClass = `course-card__level course-card__level--${course.level.toLowerCase()}`;

  return (
    <article className="course-card">
      <h3 className="course-card__title">{course.title}</h3>
      <p className="course-card__description">{course.description}</p>
      <div className="course-card__meta">
        <span className={levelClass}>{course.level}</span>
        <span>{course.duration}</span>
      </div>
    </article>
  );
}

export default CourseCard;
