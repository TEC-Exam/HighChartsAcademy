# Highcharts Academy – Architecture

## Overview

Highcharts Academy is a web app where you can find and enroll in Highcharts courses.
It has three parts: a React frontend, an Express backend and a SQLite database.
Each part has its own job, so we can change one without breaking the others.

```mermaid
flowchart LR
    A[Browser] --> B[React pages]
    B --> C[services/api.js]
    C -->|HTTP + JSON| D[Express: routes → controllers → repositories]
    D -->|SQL| E[(SQLite)]
```

## Frontend (`frontend/src`)

| Folder / file | What it does |
| --- | --- |
| `App.jsx` | Chooses which page to show from the URL |
| `pages/` | One file per page |
| `components/` | Parts used in more than one place, e.g. `CourseCard` and `Button` |
| `services/api.js` | All calls to the backend |
| `styles/` | Colours, spacing and fonts from Figma, with light and dark mode |
| `assets/icons/`, `public/icons/` | Icons exported from Figma |
| `assets/charts/` | Static SVG chart illustrations exported from Figma and used on My Learning |

### Pages

| Path | Page |
| --- | --- |
| `/` | Course catalogue with search, filters and sorting |
| `/courses/:id` | Course details. You can enroll and leave here |
| `/courses/:id/lessons/:lessonId` | Lesson reader with the lesson text, a chart and the course menu. You can mark the lesson as complete here |
| `/courses/:id/lessons/:lessonId/complete` | Lesson completion: "Great job!", progress and the next lesson |
| `/get-started`, `/get-started/role`, `/get-started/interests` | Create account, choose role, choose interests |
| `/login` | Log in |
| `/learning-path` | Recommended learning path with course progress, status and personal interests |
| `/edit-interests` | Edit previously selected interests and return to Learning Path |
| `/my-learning` | My Learning: enrolled courses, learning statistics, progress, next lesson and course filtering |
| `/profile` | My profile: name, email and colour mode |

### Learning Path

`LearningPath.jsx` uses three existing API endpoints:

- `GET /api/courses` to load the courses and their recommended order.
- `GET /api/my-learning` to load enrollments and lesson progress.
- `GET /api/onboarding` to load available roles and interests.

The courses are sorted by `pathPosition`. The total duration is calculated from `durationMinutes`.

Course status and progress are calculated in the frontend using the number of completed and total lessons. A course can have one of five statuses:

- Completed
- Current course
- In progress
- Up next
- Recommended next

The first enrolled and unfinished course in the recommended order becomes the current course. If there is no current course, the first unfinished course is recommended.

Course buttons link to the existing course details pages.

The page uses existing components, icons and design tokens. It has two columns on desktop and one column on tablet and mobile, with support for light and dark mode.

### Personalization and editing interests

The selected role and interests are read from `sessionStorage` and displayed on Learning Path.

The `/edit-interests` route reuses `InterestsPage.jsx` with an `editMode` prop.

- In onboarding mode, the page shows the onboarding steps and links to the course catalogue.
- In edit mode, the onboarding steps are hidden and the Done button returns the user to Learning Path.

Changes to interests are saved immediately in `sessionStorage`. No new API endpoints or database tables are needed.

The selected interests personalize the information shown on Learning Path, but do not change the recommended course order.

### My Learning

The My Learning page (`MyLearning.jsx`) gives the user an overview of their enrolled courses, learning progress and next steps.

The page uses existing API endpoints through `services/api.js`:

- `GET /api/users/me` provides the user's name for the personalized welcome message.
- `GET /api/my-learning` provides enrolled courses, completed and total lessons, and the next lesson.
- `GET /api/courses` provides additional course information, such as descriptions and module counts.
- `GET /api/courses/:id` provides the module information for the next lesson.
- `DELETE /api/courses/:id/enrollment` allows the user to leave a course directly from My Learning.

The frontend combines course information with learning progress. Statistics, progress percentages, course statuses and filter counts are calculated from the API data rather than hardcoded values.

The next lesson section prioritizes a course that the user has already started. If no courses are in progress, it recommends the first enrolled course that has not been completed.

The reusable `EnrolledCourseCard` component displays course information, a chart illustration, progress and a button linking to Course Details. Completed courses display a Review button.

React state is used to manage course filtering and update the page after a successful course withdrawal. A confirmation dialog informs the user that leaving a course deletes its saved progress.

The page includes loading, error and empty states. The recommendation banner adapts its message based on the user's learning progress and links to Learning Path.

The layout is responsive across desktop, tablet and mobile and uses existing design tokens, components and light and dark mode styling. Chart illustrations are static SVG assets exported from Figma, not live data visualizations.

No new dependencies, database tables or backend endpoints were required for this frontend implementation.

## Backend (`backend`)

| Folder / file | What it does |
| --- | --- |
| `server.js` | Starts the server and connects the routes |
| `routes/` | Which URL goes to which controller |
| `controllers/` | Checks the request and sends the answer with a status code |
| `data/` | The SQL, the tables (`schema.sql`) and the sample data (`seed.js`) |

### API

| Method | Endpoint | What it does |
| --- | --- | --- |
| GET | `/api/courses` | All courses, each with `pathPosition` (the order in Learning Path) |
| GET | `/api/courses/:id` | One course with learning outcomes, modules, lessons and `enrolled` (`404` if it does not exist) |
| POST | `/api/courses/:id/enrollment` | Enroll in a course (`201`) |
| DELETE | `/api/courses/:id/enrollment` | Leave a course (`204`) |
| GET | `/api/onboarding` | The roles and interests for Get started |
| GET | `/api/my-learning` | The courses the user is enrolled in, with completed and total lessons and the next lesson |
| GET | `/api/lessons/:id` | One lesson with its text, module, course and the ids of the previous and next lesson (`404` if it does not exist) |
| POST | `/api/lessons/:id/completion` | Mark a lesson as completed for the test user (`201` first time, `200` if already completed) |
| GET | `/api/users/me` | The test user's name and email |

Server errors return `500` with a short message. The details are only logged on the server, so users never see them.


## Database

The database is created automatically the first time the backend starts.
If you change `schema.sql` or `seed.js`, delete `backend/data/academy.db` and start the backend again.

```mermaid
erDiagram
    COURSES ||--o{ MODULES : has
    MODULES ||--o{ LESSONS : has
    COURSES ||--o{ LEARNING_OUTCOMES : has
    USERS ||--o{ ENROLLMENTS : has
    COURSES ||--o{ ENROLLMENTS : has
    USERS ||--o{ LESSON_PROGRESS : has
    LESSONS ||--o{ LESSON_PROGRESS : has
```

`ROLES` and `INTERESTS` are separate tables with the choices for Get started.
`COURSES.path_position` is the order of the courses in Learning Path (1 to 6).
`LESSONS.content` is the lesson text. Blocks are separated by an empty line, `## ` starts a heading, `~~~` goes before and after code, and `> ` starts the key takeaway. `[chart]` shows the Highcharts chart from `LessonChart.jsx`.

## Privacy

- There is one test user and no real login, so no passwords are stored.
- Leaving a course deletes your progress in that course.
- Your selected role and interests stay in the browser's sessionStorage and are never sent to the server.
- Interests can be updated from Learning Path without repeating the Get started process.

## Not built yet

- The hands-on exercise page
- Lesson text for the other lessons (they show "Lesson content coming soon.")
- Real login
- On My profile: learning preferences, account & security, and privacy & data