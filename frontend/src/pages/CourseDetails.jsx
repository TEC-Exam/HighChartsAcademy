import { useEffect, useState } from "react";
import { getCourse, enrollInCourse, leaveCourse } from "../services/api";
import Breadcrumb from "../components/Breadcrumb";
import LevelTag from "../components/LevelTag";
import FactTag from "../components/FactTag";
import Button from "../components/Button";
import ModuleAccordion from "../components/ModuleAccordion";
import NextLessonCard from "../components/NextLessonCard";
import CtaBanner from "../components/CtaBanner";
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
        <Breadcrumb parentLabel="Courses" parentHref="/" current="Not found" />
        <p className="status-message status-message--error" role="alert">
          {error ? "Could not load the course." : "We could not find this course."}
        </p>
        <Button href="/" variant="secondary">
          Back to all courses
        </Button>
      </main>
    );
  }

  // Count the lessons and exercises in all modules
  let lessonCount = 0;
  let exerciseCount = 0;
  for (const module of course.modules) {
    for (const lesson of module.lessons) {
      lessonCount++;
      if (lesson.title.startsWith("Exercise")) {
        exerciseCount++;
      }
    }
  }

  const moduleText =
    course.modules.length === 1 ? "1 module" : `${course.modules.length} modules`;

  let exerciseText = "";
  if (exerciseCount === 1) {
    exerciseText = " · 1 hands-on exercise";
  }
  if (exerciseCount > 1) {
    exerciseText = ` · ${exerciseCount} hands-on exercises`;
  }

  const ctaTitle =
    course.level === "Beginner"
      ? "Ready to build your first chart?"
      : "Ready to level up your charts?";

  const firstModule = course.modules[0];
  let firstLesson = null;
  if (firstModule) {
    firstLesson = firstModule.lessons[0];
  }

  return (
    <main className="academy">
      <Breadcrumb parentLabel="Courses" parentHref="/" current={course.title} />

      <section className="course-overview">
        <h1>{course.title}</h1>

        <div className="course-facts">
          {course.enrolled && <FactTag tone="success">Enrolled</FactTag>}
          <LevelTag level={course.level} />
          <FactTag>{course.duration}</FactTag>
          <FactTag>{moduleText}</FactTag>
          <FactTag>{lessonCount} lessons</FactTag>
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

      {/* Screen readers read the message out loud when it appears */}
      <div role="status">
        {message && (
          <p className={`status-message status-message--${messageType}`}>{message}</p>
        )}
      </div>

      {course.enrolled && firstLesson && (
        <NextLessonCard
          courseId={course.id}
          lesson={firstLesson}
          moduleNumber={1}
          moduleTitle={firstModule.title}
          completed={0}
          total={lessonCount}
          onLeave={handleLeave}
          leaving={saving}
        />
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
        <CtaBanner
          title={ctaTitle}
          text="Start with a gentle introduction, then put every new concept into practice."
        >
          <Button onClick={handleEnroll} disabled={saving}>
            Enroll in course
          </Button>
        </CtaBanner>
      )}
    </main>
  );
}

export default CourseDetails;