import chevronIcon from "../assets/icons/chevron-down.svg";
import "./ModuleAccordion.css";

// One module that opens and closes.
// <details> handles opening, closing, keyboard and screen readers for us.
function ModuleAccordion({ module, number, defaultOpen }) {
  const lessonText =
    module.lessons.length === 1 ? "1 lesson" : `${module.lessons.length} lessons`;

  // 1 becomes "01"
  const moduleNumber = number < 10 ? `0${number}` : `${number}`;

  return (
    <details className="module" open={defaultOpen}>
      <summary>
        <span className="module-number">{moduleNumber}</span>
        <span className="module-info">
          <span className="module-title">{module.title}</span>
          <span className="module-meta">{lessonText} · Not started</span>
        </span>
        <img src={chevronIcon} alt="" className="module-chevron" />
      </summary>

      <ol className="lesson-list">
        {module.lessons.map((lesson) => (
          <li key={lesson.id}>
            <span className="lesson-icon"></span>
            {lesson.title}
          </li>
        ))}
      </ol>
    </details>
  );
}

export default ModuleAccordion;