import { useState } from "react";
import "./ModuleAccordion.css";

/*
 * ModuleAccordion – matches "Module Row" (and "Lesson Row") in Figma.
 * The header is a <button> with aria-expanded, so it works with keyboard and screen readers.
 */
function ModuleAccordion({ module, number, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `module-${module.id}-lessons`;
  const lessonCount = module.lessons.length;
  const lessonLabel = lessonCount === 1 ? "lesson" : "lessons";

  return (
    <div className="module">
      <button
        type="button"
        className="module__summary"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        <span className="module__number">{String(number).padStart(2, "0")}</span>
        <span className="module__info">
          <span className="module__title">{module.title}</span>
          <span className="module__meta">
            {lessonCount} {lessonLabel} · Not started
          </span>
        </span>
        <svg className={`module__chevron${open ? " module__chevron--open" : ""}`} viewBox="0 0 20 20" aria-hidden="true">
          <polyline points="5,8 10,13 15,8" />
        </svg>
      </button>

      {open && (
        <ol className="module__lessons" id={panelId}>
          {module.lessons.map((lesson) => (
            <li key={lesson.id} className="lesson">
              <svg className="lesson__icon" viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="7" />
              </svg>
              <span>{lesson.title}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default ModuleAccordion;
