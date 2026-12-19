import LevelTag from "./LevelTag";
import Button from "./Button";
import "./EnrolledCourseCard.css";

function EnrolledCourseCard({ course, chart }) {
    // Calculate course progress
    const progress =
        course.totalLessons > 0
            ? Math.round(
                (course.completedLessons / course.totalLessons) * 100
            )
            : 0;

    // Determine the course status
    const isCompleted =
        course.totalLessons > 0 &&
        course.completedLessons === course.totalLessons;

    const isInProgress =
        course.completedLessons > 0 && !isCompleted;

    const status = isCompleted
        ? "Completed"
        : isInProgress
            ? "In progress"
            : "Not started yet";

    // Build the course metadata
    let details = `${course.level} · ${course.duration}`;

    if (course.moduleCount === 1) {
        details += " · 1 module";
    } else if (course.moduleCount > 1) {
        details += ` · ${course.moduleCount} modules`;
    }

    return (
        <article className="enrolled-course-card">
            <div className="enrolled-course-chart">
                <img src={chart} alt="" />
            </div>

            <div className="enrolled-course-body">
                <LevelTag level={course.level} />

                <h3 className="enrolled-course-title">
                    {course.title}
                </h3>

                <p className="enrolled-course-details">
                    {details}
                </p>

                <p className="enrolled-course-description">
                    {course.description}
                </p>
            </div>

            <div className="enrolled-course-progress">
                <div className="enrolled-course-progress-info">
                    <span
                        className={
                            isCompleted
                                ? "enrolled-course-status completed"
                                : "enrolled-course-status"
                        }
                    >
                        {status}
                    </span>

                    <span>{progress}%</span>
                </div>

                <progress
                    value={course.completedLessons}
                    max={course.totalLessons || 1}
                    aria-label={`Progress for ${course.title}`}
                />
            </div>

            <Button
                href={`/courses/${course.id}`}
                variant={isCompleted ? "secondary" : "primary"}
                aria-label={
                    isCompleted
                        ? `Review course: ${course.title}`
                        : `View course: ${course.title}`
                }
            >
                {isCompleted ? "Review" : "View Course"}
            </Button>
        </article>
    );
}

export default EnrolledCourseCard;