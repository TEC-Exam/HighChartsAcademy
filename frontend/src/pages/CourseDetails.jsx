import { useEffect, useState } from "react";
import { getCourse, enrollInCourse, leaveCourse } from "../services/api";
import Breadcrumb from "../components/Breadcrumb";
import LevelTag from "../components/LevelTag";
import FactTag from "../components/FactTag";
import Button from "../components/Button";
import ModuleAccordion from "../components/ModuleAccordion";
import NextLessonCard from "../components/NextLessonCard";
import CtaBanner from "../components/CtaBanner";
import "./CourseDetails.css";
import arrowIcon from "../assets/icons/arrow-right.svg";

/*
 * Course details – before enrolling it matches "Course Details" in Figma,
 * after enrolling it becomes the "Enrolled Course Overview" (same URL).
 */
function CourseDetails({ courseId }) {
  const [course, setCourse] = useState(null);
  const [status, setStatus] = useState("loading"); // "loading" | "ready" | "not-found" | "error"
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null); // { type: "success" | "error", text }

  useEffect(() => {
    getCourse(courseId)
      .then((data) => {
        if (data) {
          setCourse(data);
          setStatus("ready");
          document.title = `${data.title} – Highcharts Academy`;
        } else {
          setStatus("not-found");
        }
      })
      .catch(() => setStatus("error"));
  }, [courseId]);

  async function handleEnroll() {
    setSaving(true);
    setMessage(null);
    try {
      await enrollInCourse(course.id);
      setCourse({ ...course, enrolled: true });
      setMessage({ type: "success", text: `You're enrolled in ${course.title}. Have fun learning!` });
    } catch {
      setMessage({ type: "error", text: "Could not enroll you in the course. Please try again." });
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
    setMessage(null);
    try {
      await leaveCourse(course.id);
      setCourse({ ...course, enrolled: false });
      setMessage({ type: "success", text: `You have left ${course.title}.` });
    } catch {
      setMessage({ type: "error", text: "Could not leave the course. Please try again." });
    } finally {
      setSaving(false);
    }
  }

  if (status === "loading") {
    return (
      <main className="academy">
        <p className="status-message">Loading course…</p>
      </main>
    );
  }

  if (status === "not-found" || status === "error") {
    return (
      <main className="academy">
        <Breadcrumb parentLabel="Courses" parentHref="/" current="Not found" />
        <p className="status-message status-message--error" role="alert">
          {status === "not-found" ? "We could not find this course." : "Could not load the course."}
        </p>
        <Button href="/" variant="secondary">
          Back to all courses
        </Button>
      </main>
    );
  }

  const lessonCount = course.modules.reduce((sum, module) => sum + module.lessons.length, 0);
  const moduleLabel = course.modules.length === 1 ? "module" : "modules";
  const allLessons = course.modules.flatMap((module) => module.lessons);
  const exerciseCount = allLessons.filter((lesson) => lesson.title.startsWith("Exercise")).length;
  const exerciseText = exerciseCount > 0 ? ` · ${exerciseCount} hands-on exercise${exerciseCount === 1 ? "" : "s"}` : "";
  const ctaTitle = course.level === "Beginner" ? "Ready to build your first chart?" : "Ready to level up your charts?";
  const firstModule = course.modules[0];
  const firstLesson = firstModule?.lessons[0];

  return (
    <main className="academy">
      <Breadcrumb parentLabel="Courses" parentHref="/" current={course.title} />

      <section className="course-overview">
        <h1 className="course-overview__title">{course.title}</h1>

        <div className="course-overview__facts">
          {course.enrolled && <FactTag tone="success">Enrolled</FactTag>}
          <LevelTag level={course.level} />
          <FactTag>{course.duration}</FactTag>
          <FactTag>
            {course.modules.length} {moduleLabel}
          </FactTag>
          <FactTag>{lessonCount} lessons</FactTag>
        </div>

        <p className="course-overview__description">{course.description}</p>

        {!course.enrolled && (
          <>
            <Button onClick={handleEnroll} disabled={saving}>
              <img src={arrowIcon} alt="" />
              {saving ? "Enrolling…" : "Enroll in course"}
            </Button>
            <p className="course-overview__note">
              {lessonCount} lessons{exerciseText} · Learn at your own pace
            </p>
          </>
        )}
      </section>

      {/* role="status" makes screen readers announce the message (WCAG 4.1.3) */}
      <div role="status" aria-live="polite">
        {message && (
          <p className={`status-message status-message--${message.type}`}>{message.text}</p>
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
        <h2 id="content-heading" className="course-content__title">
          Course content
        </h2>
        <p className="course-content__summary">
          {course.modules.length} {moduleLabel} · {lessonCount} lessons · {course.duration}
        </p>
        <div className="course-content__modules">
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
