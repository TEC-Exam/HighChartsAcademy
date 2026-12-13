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

### Pages

| Path | Page |
| --- | --- |
| `/` | Course catalogue with search, filters and sorting |
| `/courses/:id` | Course details. You can enroll and leave here |
| `/get-started`, `/get-started/role`, `/get-started/interests` | Create account, choose role, choose interests |
| `/login` | Log in |
| `/courses/:id/lessons/:lessonId/complete` | Lesson completion: "Great job!", progress and the next lesson |
| `/profile` | My profile: name, email and colour mode |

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

Server errors return `500` with a short message. The details are only logged on the server, so users never see them.
| GET | `/api/users/me` | The test user's name and email |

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
`LESSONS.content` is the lesson text. Blocks are separated by an empty line, `## ` starts a heading, `~~~` goes before and after code, and `> ` starts the key takeaway.

## Privacy

- There is one test user and no real login, so no passwords are stored.
- Leaving a course deletes your progress in that course.
- Your role and interests from Get started stay in the browser and are never sent to the server.

## Not built yet

- The Lesson reader page (the backend for lessons is done)
- The My Learning and Learning Path pages (the backend for My Learning is done)
- Real login
- On My profile: learning preferences, account & security, and privacy & data