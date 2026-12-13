import { useEffect, useState } from "react";
import { getCourse } from "../services/api";
import Button from "../components/Button";
import arrowIcon from "../assets/icons/arrow-right.svg";
import "./LessonCompletion.css";

// Shown after "Mark as complete" (Lesson completion in Figma)
function LessonCompletion({ courseId, lessonId }) {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Load the course with its progress when the page opens
  useEffect(() => {
    async function loadCourse() {
      try {
        setCourse(await getCourse(courseId));
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadCourse();
  }, [courseId]);

  if (loading) {
    return (
      <main className="academy">
        <p className="status-message">Loading…</p>
      </main>
    );
  }

  // Go through all the lessons once and collect what the page needs
  let lessonCount = 0;
  let lesson = null;
  let lessonNumber = 0;
  let lessonModule = null;
  let lessonModuleNumber = 0;
  let nextLesson = null;
  let nextLessonNumber = 0;
  let nextModuleNumber = 0;
  const completedModules = [];
  let moduleNumber = 0;

  if (course) {
    for (const module of course.modules) {
      moduleNumber++;
      let completedInModule = 0;

      for (const l of module.lessons) {
        lessonCount++;

        // The lesson that was just completed
        if (l.id === Number(lessonId)) {
          lesson = l;
          lessonNumber = lessonCount;
          lessonModule = module;
          lessonModuleNumber = moduleNumber;
        }

        // The first lesson that is not completed is the next one
        if (l.completed) {
          completedInModule++;
        } else if (nextLesson === null) {
          nextLesson = l;
          nextLessonNumber = lessonCount;
          nextModuleNumber = moduleNumber;
        }
      }

      if (module.lessons.length > 0 && completedInModule === module.lessons.length) {
        completedModules.push(module);
      }
    }
  }

  if (error || !course || !lesson) {
    return (
      <main className="academy">
        <p className="status-message error" role="alert">
          {error ? "Could not load the course." : "We could not find this lesson."}
        </p>
        <Button href="/" variant="secondary">
          Back to all courses
        </Button>
      </main>
    );
  }

  const moduleCount = course.modules.length;

  let progressHeading = "Good start.";
  if (completedModules.length === moduleCount) {
    progressHeading = "Course completed!";
  } else if (completedModules.length * 2 >= moduleCount) {
    progressHeading = "Halfway there.";
  }

  let feedbackText = `You've completed ${lesson.title}`;
  if (completedModules.includes(lessonModule)) {
    feedbackText += ` and finished Module ${lessonModuleNumber}: ${lessonModule.title}`;
  }
  feedbackText += ".";

  return (
    <main className="academy">
      <header className="page-intro">
        <p className="eyebrow">
          {course.title} / Lesson {lessonNumber} of {lessonCount}
        </p>
        <h1>Great job!</h1>
        <p className="intro-text">You finished another step in {course.title}.</p>
      </header>

      <div className="feedback-card" role="status">
        <span className="feedback-check" aria-hidden="true">✓</span>
        <div>
          <p className="feedback-title">Lesson complete · Progress saved</p>
          <p>{feedbackText}</p>
        </div>
      </div>

      <div className="completion-columns">
        <section className="completion-card" aria-labelledby="progress-heading">
          <h2 id="progress-heading">{progressHeading}</h2>
          <progress value={completedModules.length} max={moduleCount} aria-labelledby="modules-text"></progress>
          <p id="modules-text">
            {completedModules.length} of {moduleCount} modules completed
          </p>
          {completedModules.length > 0 && (
            <p>{completedModules.map((m) => `${m.title} ✓`).join("   ")}</p>
          )}
        </section>

        <section className="completion-card" aria-labelledby="next-heading">
          {nextLesson ? (
            <>
              <p className="up-next">Up next · Module {nextModuleNumber}</p>
              <h2 id="next-heading">{nextLesson.title}</h2>
              <p>
                Lesson {nextLessonNumber} of {lessonCount}
              </p>
              <Button href={`/courses/${course.id}/lessons/${nextLesson.id}`}>
                <img src={arrowIcon} alt="" />
                Next step
              </Button>
            </>
          ) : (
            <h2 id="next-heading">You have completed all the lessons</h2>
          )}
          <Button href={`/courses/${course.id}`} variant="secondary">
            Back to course
          </Button>
        </section>
      </div>

      {nextLesson && (
        <p className="completion-note">
          Your next visit to My Learning will pick up at {nextLesson.title}.
        </p>
      )}
    </main>
  );
}

export default LessonCompletion;