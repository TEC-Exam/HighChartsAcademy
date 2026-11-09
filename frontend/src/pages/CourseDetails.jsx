import { useEffect, useState } from "react";
import { getCourse } from "../services/api";
import Breadcrumb from "../components/Breadcrumb";
import LevelTag from "../components/LevelTag";
import FactTag from "../components/FactTag";
import Button from "../components/Button";
import ModuleAccordion from "../components/ModuleAccordion";
import CtaBanner from "../components/CtaBanner";
import "./CourseDetails.css";

function CourseDetails({ courseId }) {
  const [course, setCourse] = useState(null);
  const [status, setStatus] = useState("loading"); // "loading" | "ready" | "not-found" | "error"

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

  return (
    <main className="academy">
      <Breadcrumb parentLabel="Courses" parentHref="/" current={course.title} />

      <section className="course-overview">
        <h1 className="course-overview__title">{course.title}</h1>

        <div className="course-overview__facts">
          <LevelTag level={course.level} />
          <FactTag>{course.duration}</FactTag>
          <FactTag>
            {course.modules.length} {moduleLabel}
          </FactTag>
          <FactTag>{lessonCount} lessons</FactTag>
        </div>

        <p className="course-overview__description">{course.description}</p>

        <Button showIcon>Enroll in course</Button>
        <p className="course-overview__note">Free · Self-paced · Learn at your own pace</p>
      </section>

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

      <CtaBanner
        title="Ready to start learning?"
        text="Start with a gentle introduction, then put every new concept into practice."
      >
        <Button>Enroll in course</Button>
      </CtaBanner>
    </main>
  );
}

export default CourseDetails;
