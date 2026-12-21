# Highcharts Academy – Architecture

## Overview

Highcharts Academy is a web app where you can find a Highcharts course, enroll, work through the lessons and follow your progress.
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
| `App.jsx` | Chooses which page to show from the URL, and applies the saved colour mode |
| `pages/` | One file per page |
| `components/` | Parts used in more than one place, e.g. `CourseCard`, `ModuleAccordion`, `Header` and `Footer` |
| `services/api.js` | All calls to the backend |
| `styles/` | Colours, spacing and fonts from Figma, with light and dark mode |
| `assets/icons/`, `public/icons/` | Icons exported from Figma |

### Pages

| Path | Page |
| --- | --- |
| `/` | Course catalogue with search, filters and sorting |
| `/courses/:id` | Course details with modules, lessons and progress. You can enroll, continue and leave here |
| `/courses/:id/lessons/:lessonId` | Lesson reader with text, code examples and a Highcharts chart |
| `/courses/:id/lessons/:lessonId/complete` | Lesson completion: "Great job!", progress and the next lesson |
| `/my-learning` | My Learning: enrolled courses, progress and next lesson |
| `/learning-path` | Learning Path: the suggested order of the courses |
| `/get-started`, `/get-started/role`, `/get-started/interests` | Create account, choose role, choose interests |
| `/edit-interests` | Change the interests chosen in Get started |
| `/login` | Log in |
| `/profile` | My profile: name, email and colour mode |

## Backend (`backend`)

| Folder / file | What it does |
| --- | --- |
| `server.js` | Starts the server and connects the routes |
| `config.js` | `TEST_USER_ID`, the test user every request acts as |
| `routes/` | Which URL goes to which controller |
| `controllers/` | Checks the request and sends the answer with a status code |
| `data/` | The SQL (one repository file per area), the tables (`schema.sql`) and the sample data (`seed.js`) |

### API

| Method | Endpoint | What it does |
| --- | --- | --- |
| GET | `/api/courses` | All courses, each with `pathPosition` (the order in Learning Path) |
| GET | `/api/courses/:id` | One course with learning outcomes, modules, lessons (each with `completed`) and `enrolled` (`404` if it does not exist) |
| POST | `/api/courses/:id/enrollment` | Enroll in a course (`201` first time, `200` if already enrolled) |
| DELETE | `/api/courses/:id/enrollment` | Leave a course and delete the progress in it (`204`) |
| GET | `/api/onboarding` | The roles and interests for Get started |
| GET | `/api/my-learning` | The courses the user is enrolled in, with completed and total lessons and the next lesson |
| GET | `/api/lessons/:id` | One lesson with its text, module, course and the ids of the previous and next lesson (`404` if it does not exist) |
| POST | `/api/lessons/:id/completion` | Mark a lesson as completed for the test user (`201` first time, `200` if already completed, `400` for an invalid id, `404` if the lesson does not exist) |
| GET | `/api/users/me` | The test user's name and email |

Server errors return `500` with a short message. The details are only logged on the server, so users never see them.

### Example: completing a lesson

1. The user marks a lesson as completed, and `completeLesson()` in `api.js` sends `POST /api/lessons/:id/completion`.
2. The controller checks that the id is valid (`400`) and that the lesson exists (`404`).
3. The repository saves the lesson in `lesson_progress` with `INSERT OR IGNORE`, so the same lesson is never saved twice.
4. The user sees the Lesson completion page. When the course page loads again, `GET /api/courses/:id` marks the completed lessons, and the page shows the progress and "Continue learning".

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
`LESSONS.content` is the lesson text. Blocks are separated by an empty line, `## ` starts a heading, `~~~` goes before and after code, `> ` starts the key takeaway, and `[chart]` on its own line shows the lesson's Highcharts chart.

## Privacy

- There is one test user and no real login, so no passwords are stored.
- Leaving a course deletes your progress in that course. The page asks first.
- Your role and interests from Get started stay in the browser (`sessionStorage`) and are never sent to the server.
- The colour mode is saved in the browser (`localStorage`).

## Not built yet

- Real login and user accounts
- Hands-on exercises (designed in Figma, not built). The exercise lessons exist in the course structure, but are shown as normal reading lessons
- Prerequisites on the course page (designed in Figma, not built)
- Lesson content: only 1 of 38 lessons has full text ("Configuring Axes and Series" in Highcharts Fundamentals). The other lessons show "Lesson content coming soon."
- Chart previews outside the lessons (designed in Figma on most screens; My Learning uses static chart images)
- An insights page for Highsoft (the progress data is saved, so it can be built later)
- On My profile: editing name and email, account & security, and privacy & data
- Automated tests