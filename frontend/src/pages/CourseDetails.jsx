import { useEffect, useState } from "react";
import { getCourse, enrollInCourse, leaveCourse } from "../services/api";
import LevelTag from "../components/LevelTag";
import Button from "../components/Button";
import ModuleAccordion from "../components/ModuleAccordion";
import arrowIcon from "../assets/icons/arrow-right.svg";
import "./CourseDetails.css";

function CourseDetails({ courseId }) {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  // Load the course when the page opens
  useEffect(() => {
    async function loadCourse() {
      try {
        const data = await getCourse(courseId);
        setCourse(data); // null if the course does not exist
        if (data) {
          document.title = `${data.title} – Highcharts Academy`;
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadCourse();
  }, [courseId]);

  // Shows a green or red message under the course overview
  function showMessage(type, text) {
    setMessageType(type);
    setMessage(text);
  }

  async function handleEnroll() {
    setSaving(true);
    setMessage("");
    try {
      await enrollInCourse(course.id);
      setCourse({ ...course, enrolled: true });
      showMessage("success", `You're enrolled in ${course.title}. Have fun learning!`);
    } catch {
      showMessage("error", "Could not enroll you in the course. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLeave() {
    const confirmed = window.confirm(
      `Leave ${course.title}? Your progress in this course will be deleted.`
    );
    if (!confirmed) return;

    setSaving(true);
    setMessage("");
    try {
      await leaveCourse(course.id);
      setCourse({ ...course, enrolled: false });
      showMessage("success", `You have left ${course.title}.`);
    } catch {
      showMessage("error", "Could not leave the course. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="academy">
        <p className="status-message">Loading course…</p>
      </main>
    );
  }

  if (error || !course) {
    return (
      <main className="academy">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb">
            <li>
              <a href="/">Courses</a>
            </li>
            <li aria-current="page">{error ? "Error" : "Not found"}</li>
          </ol>
        </nav>
        <p className="status-message error" role="alert">
          {error ? "Could not load the course." : "We could not find this course."}
        </p>
        <Button href="/" variant="secondary">
          Back to all courses
        </Button>
      </main>
    );
  }

  // Count the lessons, exercises and completed lessons, and find the next lesson
  let lessonCount = 0;
  let exerciseCount = 0;
  let completedCount = 0;
  let nextLesson = null;
  let nextModule = null;
  let nextModuleNumber = 0;
  let moduleNumber = 0;

  for (const module of course.modules) {
    moduleNumber++;
    for (const lesson of module.lessons) {
      lessonCount++;
      if (lesson.title.startsWith("Exercise")) {
        exerciseCount++;
      }
      if (lesson.completed) {
        completedCount++;
      } else if (nextLesson === null) {
        // The first lesson that is not completed
        nextLesson = lesson;
        nextModule = module;
        nextModuleNumber = moduleNumber;
      }
    }
  }

  const started = completedCount > 0;

  const moduleText =
    course.modules.length === 1 ? "1 module" : `${course.modules.length} modules`;

  let exerciseText = "";
  if (exerciseCount === 1) {
    exerciseText = " · 1 hands-on exercise";
  }
  if (exerciseCount > 1) {
    exerciseText = ` · ${exerciseCount} hands-on exercises`;
  }

  return (
    <main className="academy">
      <nav aria-label="Breadcrumb">
        <ol className="breadcrumb">
          <li>
            <a href="/">Courses</a>
          </li>
          <li aria-current="page">{course.title}</li>
        </ol>
      </nav>

      <section className="course-overview">
        <h1>{course.title}</h1>

        <div className="course-facts">
          {course.enrolled && <span className="fact-tag success">Enrolled</span>}
          <LevelTag level={course.level} />
          <span className="fact-tag">{course.duration}</span>
          <span className="fact-tag">{moduleText}</span>
          <span className="fact-tag">{lessonCount} lessons</span>
        </div>

        <p className="course-description">{course.description}</p>

        {!course.enrolled && (
          <>
            <Button onClick={handleEnroll} disabled={saving}>
              <img src={arrowIcon} alt="" />
              {saving ? "Enrolling…" : "Enroll in course"}
            </Button>
            <p className="course-note">
              {lessonCount} lessons{exerciseText} · Learn at your own pace
            </p>
          </>
        )}
      </section>

      {course.outcomes.length > 0 && (
        <section className="learn-box" aria-labelledby="learn-heading">
          <h2 id="learn-heading">What you'll learn</h2>
          <ul>
            {course.outcomes.map((outcome) => (
              <li key={outcome.id}>{outcome.text}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Screen readers read the message out loud when it appears */}
      <div role="status">
        {message && (
          <p className={`status-message ${messageType}`}>{message}</p>
        )}
      </div>

      {course.enrolled && (
        <section className="next-lesson" aria-labelledby="next-lesson-title">
          {nextLesson ? (
            <>
              <p className="next-lesson-label">Your next lesson</p>
              <h2 id="next-lesson-title">{nextLesson.title}</h2>
              <p className="next-lesson-module">
                Module {nextModuleNumber} · {nextModule.title}
              </p>
            </>
          ) : (
            <>
              <p className="next-lesson-label">Course completed</p>
              <h2 id="next-lesson-title">You have completed all the lessons</h2>
            </>
          )}

          <label htmlFor="course-progress" className="progress-label">
            {completedCount} of {lessonCount} lessons completed
          </label>
          <progress id="course-progress" value={completedCount} max={lessonCount}></progress>

          <div className="next-lesson-actions">
            {nextLesson && (
              <Button href={`/courses/${course.id}/lessons/${nextLesson.id}`}>
                <img src={arrowIcon} alt="" />
                {started ? "Continue learning" : "Start course"}
              </Button>
            )}
            <button
              type="button"
              className="leave-button"
              onClick={handleLeave}
              disabled={saving}
            >
              Leave course
            </button>
          </div>
        </section>
      )}

      <section className="course-content" aria-labelledby="content-heading">
        <h2 id="content-heading">Course content</h2>
        <p className="content-summary">
          {moduleText} · {lessonCount} lessons · {course.duration}
        </p>
        <div className="module-list">
          {course.modules.map((module, index) => (
            <ModuleAccordion
              key={module.id}
              module={module}
              number={index + 1}
              defaultOpen={index === 0}
            />
          ))}
        </div>
      </section>

      {!course.enrolled && (
        <section className="cta-banner">
          <h2>{course.ctaTitle}</h2>
          <p>Start with a gentle introduction, then put every new concept into practice.</p>
          <Button onClick={handleEnroll} disabled={saving}>
            Enroll in course
          </Button>
        </section>
      )}
    </main>
  );
}

export default CourseDetails;