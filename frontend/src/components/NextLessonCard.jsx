import Button from "./Button";
import ProgressBar from "./ProgressBar";
import "./NextLessonCard.css";

/* NextLessonCard – the "Your next lesson" card from the Enrolled Course Overview in Figma. */
function NextLessonCard({ courseId, lesson, moduleNumber, moduleTitle, completed, total, onLeave, leaving }) {
  const started = completed > 0;

  return (
    <section className="next-lesson" aria-labelledby="next-lesson-title">
      <p className="next-lesson__eyebrow">Your next lesson</p>
      <h2 id="next-lesson-title" className="next-lesson__title">
        {lesson.title}
      </h2>
      <p className="next-lesson__module">
        Module {moduleNumber} · {moduleTitle}
      </p>

      <ProgressBar value={completed} max={total} label={`${completed} of ${total} lessons completed`} />

      <div className="next-lesson__actions">
        <Button href={`/courses/${courseId}/lessons/${lesson.id}`} showIcon>
          {started ? "Continue learning" : "Start course"}
        </Button>
        <button type="button" className="next-lesson__leave" onClick={onLeave} disabled={leaving}>
          Leave course
        </button>
      </div>
    </section>
  );
}

export default NextLessonCard;
