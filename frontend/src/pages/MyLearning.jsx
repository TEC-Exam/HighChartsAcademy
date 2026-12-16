import { useEffect, useState } from "react";
import {
    getCurrentUser,
    getMyLearning,
    getCourses,
    getCourse,
    leaveCourse
} from "../services/api";
import Button from "../components/Button";
import EnrolledCourseCard from "../components/EnrolledCourseCard";
import arrowIcon from "../assets/icons/arrow-right.svg";
import barComparisonChart from "../assets/charts/bar-comparison.svg";
import barChart from "../assets/charts/bar.svg";
import donutChart from "../assets/charts/donut.svg";
import lineChart from "../assets/charts/line.svg";
import "./MyLearning.css";

// Assign chart illustrations to courses
const courseCharts = {
    1: barComparisonChart,
    2: barChart,
    3: barChart,
    4: lineChart,
    5: donutChart,
    6: lineChart
};

function MyLearning() {
    const [user, setUser] = useState(null);
    const [myLearning, setMyLearning] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [nextCourseDetails, setNextCourseDetails] = useState(null);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");

    // Load the user, enrolled courses and course information
    useEffect(() => {
        async function loadMyLearning() {
            try {
                const userData = await getCurrentUser();
                const learningData = await getMyLearning();
                const courseData = await getCourses();

                setUser(userData);
                setMyLearning(learningData);
                setCourses(courseData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadMyLearning();
    }, []);

    // Prioritize a course that the user has already started
    const nextCourse =
        myLearning.find(
            (course) =>
                course.completedLessons > 0 && course.nextLesson
        ) ||
        myLearning.find((course) => course.nextLesson) ||
        null;

    const nextCourseId = nextCourse?.id;

    // Load module information for the next lesson
    useEffect(() => {
        if (!nextCourseId) {
            return;
        }

        let cancelled = false;

        async function loadNextCourse() {
            try {
                const data = await getCourse(nextCourseId);

                if (!cancelled) {
                    setNextCourseDetails(data);
                }
            } catch {
                if (!cancelled) {
                    setNextCourseDetails(null);
                }
            }
        }

        loadNextCourse();

        return () => {
            cancelled = true;
        };
    }, [nextCourseId]);

    if (loading) {
        return (
            <main className="academy">
                <p className="status-message">Loading your learning progress...</p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="academy">
                <p className="status-message error" role="alert">
                    {error}
                </p>
            </main>
        );
    }

    const firstName = user?.name?.split(" ")[0];

    // Combine course information with the user's learning progress
    const enrolledCourses = myLearning.map((enrolledCourse) => {
        const courseDetails = courses.find(
            (course) => course.id === enrolledCourse.id
        );

        return {
            ...courseDetails,
            ...enrolledCourse
        };
    });

    // Calculate learning statistics from enrolled courses
    const enrolledCount = myLearning.length;

    const completedCount = myLearning.filter(
        (course) =>
            course.totalLessons > 0 &&
            course.completedLessons === course.totalLessons
    ).length;

    const inProgressCount = myLearning.filter(
        (course) =>
            course.completedLessons > 0 &&
            course.completedLessons < course.totalLessons
    ).length;

    // Filter enrolled courses based on the selected status
    const filteredCourses = enrolledCourses.filter((course) => {
        if (activeFilter === "in-progress") {
            return (
                course.completedLessons > 0 &&
                course.completedLessons < course.totalLessons
            );
        }

        if (activeFilter === "completed") {
            return (
                course.totalLessons > 0 &&
                course.completedLessons === course.totalLessons
            );
        }

        return true;
    });

    // Define messages for empty course lists
    const emptyMessages = {
        all: "You haven't enrolled in any courses yet.",
        "in-progress": "You haven't started any courses yet.",
        completed: "You haven't completed any courses yet."
    };

    // Personalize the learning path recommendation
    let recommendationText =
        "Follow a recommended learning path to build your skills, one course at a time.";

    if (completedCount === courses.length && courses.length > 0) {
        recommendationText =
            "You've completed all available courses. Revisit your learning path to refresh your knowledge.";
    } else if (completedCount > 0) {
        recommendationText =
            "You've made great progress. Keep building your skills by following your recommended learning path.";
    } else if (inProgressCount > 0) {
        recommendationText =
            "Keep building on what you've learned and discover the next steps in your learning path.";
    }

    // Calculate progress for the next course
    const nextCourseProgress =
        nextCourse && nextCourse.totalLessons > 0
            ? Math.round(
                (nextCourse.completedLessons / nextCourse.totalLessons) * 100
            )
            : 0;

    // Find the module that contains the next lesson
    const nextModuleIndex =
        nextCourse && nextCourseDetails?.id === nextCourse.id
            ? nextCourseDetails.modules.findIndex((module) =>
                module.lessons.some(
                    (lesson) => lesson.id === nextCourse.nextLesson.id
                )
            )
            : -1;

    const nextModule =
        nextModuleIndex >= 0
            ? nextCourseDetails.modules[nextModuleIndex]
            : null;

    // Remove the user from the selected course
    async function handleLeave() {
        if (!nextCourse) return;

        const confirmed = window.confirm(
            `Leave ${nextCourse.title}? Your progress in this course will be deleted.`
        );

        if (!confirmed) return;

        setSaving(true);
        setMessage("");

        try {
            await leaveCourse(nextCourse.id);

            setMyLearning((previousCourses) =>
                previousCourses.filter(
                    (course) => course.id !== nextCourse.id
                )
            );
        } catch {
            setMessage("Could not leave the course. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <main className="academy my-learning">
            <section className="page-intro">
                <p className="eyebrow">Your learning workspace</p>
                <h1>Welcome back, {firstName}.</h1>
                <p className="intro-text">
                    Pick up right where you left off.
                </p>
            </section>
            {/* Learning statistics */}
            <section className="learning-stats" aria-label="Learning statistics">
                <div className="learning-stat-card">
                    <span className="learning-stat-value">{enrolledCount}</span>
                    <span className="learning-stat-label">Enrolled</span>
                </div>

                <div className="learning-stat-card">
                    <span className="learning-stat-value">{completedCount}</span>
                    <span className="learning-stat-label">Completed</span>
                </div>

                <div className="learning-stat-card">
                    <span className="learning-stat-value">{inProgressCount}</span>
                    <span className="learning-stat-label">In progress</span>
                </div>
            </section>
            {/* Feedback when leaving a course fails */}
            {message && (
                <p className="status-message error" role="alert">
                    {message}
                </p>
            )}

            {/* Your next lesson */}
            {nextCourse && (
                <section
                    className="learning-next-card"
                    aria-labelledby="learning-next-title"
                >
                    <div className="learning-next-content">
                        <p className="next-lesson-label">
                            Your next lesson
                        </p>

                        <h2 id="learning-next-title">
                            {nextCourse.title}
                        </h2>

                        <p className="next-lesson-module">
                            {nextModule
                                ? `Module ${nextModuleIndex + 1} · ${nextModule.title}`
                                : nextCourse.nextLesson.title}
                        </p>

                        <div className="learning-next-progress">
                            <div className="learning-progress-info">
                                <label
                                    htmlFor="learning-next-progress"
                                    className="progress-label"
                                >
                                    {nextCourse.completedLessons} of{" "}
                                    {nextCourse.totalLessons} lessons completed
                                </label>

                                <span>{nextCourseProgress}%</span>
                            </div>

                            <progress
                                id="learning-next-progress"
                                value={nextCourse.completedLessons}
                                max={nextCourse.totalLessons}
                            />
                        </div>

                        <div className="next-lesson-actions">
                            <Button
                                href={`/courses/${nextCourse.id}/lessons/${nextCourse.nextLesson.id}`}
                            >
                                <img src={arrowIcon} alt="" />

                                {nextCourse.completedLessons > 0
                                    ? "Continue learning"
                                    : "Start course"}
                            </Button>

                            <button
                                type="button"
                                className="leave-button"
                                onClick={handleLeave}
                                disabled={saving}
                            >
                                {saving ? "Leaving..." : "Leave course"}
                            </button>
                        </div>
                    </div>

                    <div className="learning-next-chart">
                        <img
                            src={courseCharts[nextCourse.id] || barChart}
                            alt=""
                        />
                    </div>
                </section>
            )}
            {/* Enrolled courses */}
            <section
                className="learning-courses"
                aria-labelledby="learning-courses-title"
            >
                <h2 id="learning-courses-title">Your courses</h2>

                {/* Course status filters */}
                <div
                    className="learning-course-filters"
                    role="group"
                    aria-label="Filter enrolled courses"
                >
                    <button
                        type="button"
                        className={activeFilter === "all" ? "active" : ""}
                        aria-pressed={activeFilter === "all"}
                        onClick={() => setActiveFilter("all")}
                    >
                        All courses ({enrolledCount})
                    </button>

                    <button
                        type="button"
                        className={activeFilter === "in-progress" ? "active" : ""}
                        aria-pressed={activeFilter === "in-progress"}
                        onClick={() => setActiveFilter("in-progress")}
                    >
                        In progress ({inProgressCount})
                    </button>

                    <button
                        type="button"
                        className={activeFilter === "completed" ? "active" : ""}
                        aria-pressed={activeFilter === "completed"}
                        onClick={() => setActiveFilter("completed")}
                    >
                        Completed ({completedCount})
                    </button>
                </div>

                {filteredCourses.length > 0 ? (
                    <div className="learning-courses-grid">
                        {filteredCourses.map((course) => (
                            <EnrolledCourseCard
                                key={course.id}
                                course={course}
                                chart={courseCharts[course.id] || barChart}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="learning-empty-state">
                        <p role="status">{emptyMessages[activeFilter]}</p>

                        {enrolledCount === 0 && (
                            <Button href="/">Browse courses</Button>
                        )}
                    </div>
                )}
            </section>
            {/* Learning path recommendation */}
            <section
                className="learning-recommendation"
                aria-labelledby="learning-recommendation-title"
            >
                <div className="learning-recommendation-content">
                    <h2 id="learning-recommendation-title">
                        A clear path to better charts
                    </h2>

                    <p>{recommendationText}</p>
                </div>

                <Button
                    href="/learning-path"
                    variant="secondary"
                >
                    View Learning Path
                </Button>
            </section>
        </main>
    );
}

export default MyLearning;