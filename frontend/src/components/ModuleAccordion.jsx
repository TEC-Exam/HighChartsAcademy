import chevronIcon from "../assets/icons/chevron-down.svg";
import "./ModuleAccordion.css";

// One module that opens and closes.
// <details> handles opening, closing, keyboard and screen readers for us.
// courseId and activeLessonId are only used in the lesson reader, where the lessons are links.
function ModuleAccordion({ module, number, defaultOpen, courseId, activeLessonId }) {
  const lessonText =
    module.lessons.length === 1 ? "1 lesson" : `${module.lessons.length} lessons`;

  // 1 becomes "01"
  const moduleNumber = number < 10 ? `0${number}` : `${number}`;

  // How many lessons in this module are completed
  let completedCount = 0;
  for (const lesson of module.lessons) {
    if (lesson.completed) {
      completedCount++;
    }
  }

  let status = "Not started";
  if (completedCount > 0 && completedCount === module.lessons.length) {
    status = "Completed";
  } else if (completedCount > 0) {
    status = "In progress";
  }


  return (
    <details className="module" open={defaultOpen}>
      <summary>
        <span className="module-number">{moduleNumber}</span>
        <span className="module-info">
          <span className="module-title">{module.title}</span>
          <span className="module-meta">{lessonText} · {status}</span>
        </span>
        <img src={chevronIcon} alt="" className="module-chevron" />
      </summary>

      <ol className="lesson-list">
        {module.lessons.map((lesson) => (
          <li key={lesson.id} className={lesson.completed ? "done" : ""}>
            <span className="lesson-icon"></span>
            {courseId ? (
              <a
                href={`/courses/${courseId}/lessons/${lesson.id}`}
                aria-current={lesson.id === activeLessonId ? "page" : undefined}
              >
                {lesson.title}
              </a>
            ) : (
              lesson.title
            )}
            {lesson.completed && <span className="visually-hidden"> (completed)</span>}
          </li>
        ))}
      </ol>
    </details>
  );
}

export default ModuleAccordion;