function CourseCard({ course }) {
  return (
    <article className="course-card">
      <h3>{course.title}</h3>
      <p>Level: {course.level}</p>
      <p>Duration: {course.duration}</p>
    </article>
  );
}

export default CourseCard;