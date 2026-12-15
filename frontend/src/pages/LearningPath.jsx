import { useEffect, useState } from "react";
import { getCourses, getMyLearning, getOnboardingOptions } from "../services/api";
import Button from "../components/Button";
import "./LearningPath.css";
import recommendationIcon from "../assets/icons/recommendation.svg";

function LearningPath() {
    const [courses, setCourses] = useState([]);
    const [myLearning, setMyLearning] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [roles, setRoles] = useState([]);
    const [interests, setInterests] = useState([]);

    // Load courses and learning progress when the page opens
    useEffect(() => {
        async function loadLearningPath() {
            try {
                const courseData = await getCourses();
                const progressData = await getMyLearning();

                setCourses(courseData);
                setMyLearning(progressData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadLearningPath();
    }, []);

    // Load the available roles and interests
    useEffect(() => {
        async function loadOnboardingOptions() {
            try {
                const options = await getOnboardingOptions();

                setRoles(options.roles);
                setInterests(options.interests);
            } catch {
                // Personalization is optional
            }
        }

        loadOnboardingOptions();
    }, []);

    // Find the user's selected role and interests
    const selectedRole = roles.find(
        (role) => role.value === sessionStorage.getItem("role")
    );

    const chosenInterests =
        JSON.parse(sessionStorage.getItem("interests")) || [];

    const selectedInterests = interests.filter(
        (interest) => chosenInterests.includes(interest.value)
    );

    // Sort courses in the recommended learning order
    const sortedCourses = [...courses].sort(
        (a, b) => a.pathPosition - b.pathPosition
    );

    // Calculate the total duration of the learning path
    const totalMinutes = courses.reduce(
        (total, course) => total + course.durationMinutes,
        0
    );

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    // Find all fully completed courses
    const completedCourses = myLearning.filter(
        (course) =>
            course.totalLessons > 0 &&
            course.completedLessons === course.totalLessons
    );

    // Find courses that the user has not completed
    const remainingCourses = sortedCourses.filter(
        (course) =>
            !completedCourses.some((completed) => completed.id === course.id)
    );

    // Find the first enrolled course that is not completed
    const currentCourse = remainingCourses.find(
        (course) => myLearning.some((item) => item.id === course.id)
    );

    // Find the next recommended course
    const nextCourse = currentCourse
        ? remainingCourses.find(
            (course) => course.pathPosition > currentCourse.pathPosition
        )
        : remainingCourses[0];

    // Get progress for the current course
    const currentProgress = myLearning.find(
        (course) => course.id === currentCourse?.id
    );

    const currentPercentage =
        currentProgress && currentProgress.totalLessons > 0
            ? Math.round(
                (currentProgress.completedLessons /
                    currentProgress.totalLessons) * 100
            )
            : 0;

    // Find the course to continue with or start next
    const recommendedCourse = currentCourse || remainingCourses[0];

    return (
        <main className="academy learning-path">
            <header className="page-intro">
                <p className="eyebrow">Your recommended learning path</p>
                <h1>Build with confidence.</h1>
                <p className="intro-text">
                    A practical route from clear data to accessible,
                    interactive Highcharts experiences.
                </p>
            </header>

            {loading && (
                <p className="status-message">Loading learning path…</p>
            )}

            {error && (
                <p className="status-message error" role="alert">
                    Could not load your learning path.
                </p>
            )}

            {!loading && !error && (
                <section
                    className="learning-path-content"
                    aria-label="Recommended learning path"
                >
                    <div className="learning-path-main">
                        <div className="learning-path-summary">
                            <div className="learning-path-tags">
                                {selectedRole && (
                                    <span>{selectedRole.label}</span>
                                )}
                                <span>Beginner → Advanced</span>
                            </div>

                            <h2>From first principles to production</h2>

                            <p className="learning-path-meta">
                                {courses.length} courses · {hours}h {minutes}m total · Self-paced
                            </p>

                            <p className="learning-path-summary-progress">
                                {completedCourses.length} of {courses.length} courses complete

                                {currentCourse && (
                                    <> · Your current course is {currentPercentage}% complete</>
                                )}
                            </p>

                            {recommendedCourse && (
                                <Button
                                    href={`/courses/${recommendedCourse.id}`}
                                    variant="primary"
                                >
                                    {currentCourse ? "Continue learning" : "Start learning"}
                                </Button>
                            )}
                        </div>

                        <ol className="learning-path-timeline">
                            {sortedCourses.map((course) => {
                                const progress = myLearning.find(
                                    (item) => item.id === course.id
                                );

                                // Calculate the course progress percentage
                                const percentage =
                                    progress && progress.totalLessons > 0
                                        ? Math.round(
                                            (progress.completedLessons / progress.totalLessons) * 100
                                        )
                                        : 0;

                                // Determine the course status
                                let status = "Recommended next";

                                if (completedCourses.some((item) => item.id === course.id)) {
                                    status = "Completed";
                                } else if (currentCourse?.id === course.id) {
                                    status = "Current course";
                                } else if (progress) {
                                    status = "In progress";
                                } else if (nextCourse?.id === course.id) {
                                    status = "Up next";
                                }

                                return (
                                    <li
                                        key={course.id}
                                        className={`learning-path-step${status === "Current course" ? " is-current" : ""}${status === "Completed" ? " is-completed" : ""}`}
                                    >
                                        <div className="learning-path-step-number" aria-hidden="true">
                                            {status === "Completed"
                                                ? "✓"
                                                : String(course.pathPosition).padStart(2, "0")}
                                        </div>

                                        <div className="learning-path-course-card">
                                            <p className="learning-path-status">{status}</p>

                                            <h3>{course.title}</h3>

                                            <p className="learning-path-course-meta">
                                                {course.level} · {course.duration}
                                            </p>

                                            <p className="learning-path-course-description">
                                                {course.description}
                                            </p>

                                            {progress && status !== "Completed" && (
                                                <div className="learning-path-progress">
                                                    <div className="learning-path-progress-info">
                                                        <span>
                                                            {progress.completedLessons} of{" "}
                                                            {progress.totalLessons} lessons completed
                                                        </span>
                                                        <span>{percentage}%</span>
                                                    </div>

                                                    <progress
                                                        value={percentage}
                                                        max={100}
                                                        aria-label={`Progress in ${course.title}`}
                                                    />
                                                </div>
                                            )}

                                            <Button
                                                href={`/courses/${course.id}`}
                                                variant={status === "Current course" ? "primary" : "secondary"}
                                            >
                                                {status === "Completed"
                                                    ? "Review course"
                                                    : progress
                                                        ? "Continue learning"
                                                        : "View course"}
                                            </Button>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>

                    <aside
                        className="learning-path-sidebar"
                        aria-label="Learning path guidance"
                    >
                        <div className="learning-path-info-card">
                            <div className="learning-path-info-heading">
                                <img
                                    src={recommendationIcon}
                                    alt=""
                                    className="learning-path-info-icon"
                                />
                                <h3>Your path, your pace.</h3>
                            </div>

                            <p>
                                Start with the foundations, build in code,
                                and then explore the topics that matter
                                to your project.
                            </p>

                            <p>
                                Courses stay available in any order.
                                Recommendations guide you; they don't
                                lock you in.
                            </p>
                        </div>

                        <div className="learning-path-info-card">
                            <h3>Tailored to your interests</h3>

                            {selectedInterests.length > 0 && (
                                <div className="learning-path-tags">
                                    {selectedInterests.map((interest) => (
                                        <span key={interest.value}>
                                            {interest.label}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <p>
                                Explore the topics that matter most
                                to your learning goals.
                            </p>

                            <Button href="/edit-interests" variant="secondary">
                                Edit interests
                            </Button>
                        </div>

                        <div className="learning-path-info-card">
                            <h3>New to JavaScript?</h3>

                            <p>
                                Before Fundamentals, get comfortable
                                with arrays, objects and basic HTML.
                                Every exercise includes starter code
                                and a hint.
                            </p>
                        </div>
                    </aside>
                </section>
            )}
        </main>
    );
}

export default LearningPath;