import { useEffect, useState } from "react";
import { getCourse, getLesson, completeLesson } from "../services/api";
import Button from "../components/Button";
import ModuleAccordion from "../components/ModuleAccordion";
import LessonChart from "../components/LessonChart";
import arrowIcon from "../assets/icons/arrow-right.svg";
import "./LessonReader.css";

// Turns one block of the lesson text into HTML.
// The format is explained above lessonContent in backend/data/seed.js.
function LessonBlock({ text }) {
  if (text.startsWith("## ")) {
    return <h2>{text.replace("## ", "")}</h2>;
  }

  if (text.startsWith("~~~")) {
    // tabIndex lets keyboard users scroll long lines of code
    return (
      <pre className="lesson-code" tabIndex={0}>
        <code>{text.replaceAll("~~~", "").trim()}</code>
      </pre>
    );
  }

  if (text.startsWith("> ")) {
    return (
      <div className="key-takeaway">
        <p className="key-takeaway-title">Key Takeaway</p>
        <p>{text.replace("> ", "")}</p>
      </div>
    );
  }

  if (text === "[chart]") {
    return <LessonChart />;
  }

  return <p>{text}</p>;
}

function LessonReader({ courseId, lessonId }) {
  const [course, setCourse] = useState(null);
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  // Load the course (for the menu) and the lesson (for the text)
  useEffect(() => {
    async function loadLesson() {
      try {
        const courseData = await getCourse(courseId);
        const lessonData = await getLesson(lessonId);
        setCourse(courseData);
        setLesson(lessonData);
        if (lessonData) {
          document.title = `${lessonData.title} – Highcharts Academy`;
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadLesson();
  }, [courseId, lessonId]);

  // Saves the progress, then goes to the "Great job!" page
  async function handleComplete() {
    setSaving(true);
    setSaveError(false);
    try {
      await completeLesson(lesson.id);
      window.location.href = `/courses/${course.id}/lessons/${lesson.id}/complete`;
    } catch {
      setSaveError(true);
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="academy">
        <p className="status-message">Loading lesson…</p>
      </main>
    );
  }

  // The lesson must also belong to the course in the URL
  if (error || !course || !lesson || lesson.courseId !== course.id) {
    return (
      <main className="academy">
        <p className="status-message error" role="alert">
          {error ? "Could not load the lesson." : "We could not find this lesson."}
        </p>
        <Button href="/" variant="secondary">
          Back to all courses
        </Button>
      </main>
    );
  }

  // Go through all the lessons once and collect what the page needs
  let lessonCount = 0;
  let completedCount = 0;
  let lessonNumber = 0;
  let activeModule = null;
  let activeModuleNumber = 0;
  let isCompleted = false;
  let nextLesson = null;
  let moduleNumber = 0;

  for (const module of course.modules) {
    moduleNumber++;
    for (const l of module.lessons) {
      lessonCount++;
      if (l.completed) {
        completedCount++;
      }
      // The lesson we are reading now
      if (l.id === lesson.id) {
        lessonNumber = lessonCount;
        activeModule = module;
        activeModuleNumber = moduleNumber;
        isCompleted = l.completed;
      }
      if (l.id === lesson.nextLessonId) {
        nextLesson = l;
      }
    }
  }

  const percent = Math.round((completedCount / lessonCount) * 100);

  let completeText = "Mark as complete";
  if (nextLesson && nextLesson.title.startsWith("Exercise")) {
    completeText = "Complete and practice";
  }

  // An empty line separates the blocks in the lesson text
  const blocks = lesson.content.split("\n\n");

  return (
    <main className="academy">
      <nav aria-label="Breadcrumb">
        <ol className="breadcrumb">
          <li>
            <a href={`/courses/${course.id}`}>{course.title}</a>
          </li>
          <li>Module {activeModuleNumber}</li>
          <li aria-current="page">{lesson.title}</li>
        </ol>
      </nav>

      <div className="lesson-columns">
        {/* Only shown on tablet and mobile, where the menu is below the text */}
        <a className="content-link" href="#course-menu">
          Course content · {completedCount} / {lessonCount} complete
        </a>

        <article className="lesson-article">
          <h1>{lesson.title}</h1>
          <p className="lesson-tag">
            Lesson {lessonNumber} of {lessonCount}
          </p>

          {blocks.map((block, index) => (
            <LessonBlock key={index} text={block} />
          ))}

          {saveError && (
            <p className="status-message error" role="alert">
              Could not save your progress. Please try again.
            </p>
          )}

          <div className="lesson-actions">
            {lesson.previousLessonId && (
              <Button
                href={`/courses/${course.id}/lessons/${lesson.previousLessonId}`}
                variant="secondary"
              >
                Previous
              </Button>
            )}
            {!isCompleted && (
              <Button onClick={handleComplete} disabled={saving}>
                <img src={arrowIcon} alt="" />
                {saving ? "Saving…" : completeText}
              </Button>
            )}
            {nextLesson && (
              <Button
                href={`/courses/${course.id}/lessons/${nextLesson.id}`}
                variant={isCompleted ? "primary" : "secondary"}
              >
                Next
              </Button>
            )}
          </div>

          <p className="lesson-note">
            {isCompleted
              ? "You have completed this lesson."
              : `Completing this reading saves lesson ${lessonNumber}.`}
          </p>
        </article>

        <nav id="course-menu" className="course-menu" aria-labelledby="menu-heading">
          <h2 id="menu-heading">Course content</h2>
          <div className="menu-progress">
            <label htmlFor="lesson-progress">
              {completedCount} / {lessonCount} lessons
            </label>
            <span>{percent}%</span>
            <progress id="lesson-progress" value={completedCount} max={lessonCount}></progress>
          </div>

          {course.modules.map((module, index) => (
            <ModuleAccordion
              key={module.id}
              module={module}
              number={index + 1}
              defaultOpen={module.id === activeModule.id}
              courseId={course.id}
              activeLessonId={lesson.id}
            />
          ))}
        </nav>
      </div>
    </main>
  );
}

export default LessonReader;