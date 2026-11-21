# Highcharts Academy – Architecture

## Overview

Highcharts Academy is a fullstack web application with a React frontend, a Node.js/Express backend and a SQLite database.

We use a separation of concerns approach: the user interface, the API logic and the data access each live in their own layer, so one part can change without breaking the others.

## Current Architecture

```mermaid
flowchart TD
    U[User / Browser] --> APP[App.jsx – simple routing]
    APP --> H[Header]
    APP --> CAT[CourseCatalogue page]
    APP --> DET[CourseDetails page]
    APP --> AUTH[Login / Create account pages]

    CAT --> API[services/api.js]
    DET --> API

    API -->|GET /api/courses, /api/courses/:id| R[routes/courses.js]
    API -->|POST / DELETE /api/courses/:id/enrollment| R
    R --> C[controllers/coursesController.js]
    R --> EC[controllers/enrollmentsController.js]
    C --> REPO[data/coursesRepository.js]
    EC --> EREPO[data/enrollmentsRepository.js]
    REPO -->|parameterised SQL| DB[(SQLite – academy.db)]
    EREPO -->|parameterised SQL| DB
    C -->|JSON| API
    EC -->|JSON| API
```

## Frontend

The frontend is built with React and Vite.

| Folder / file | Responsibility |
| --- | --- |
| `App.jsx` | Chooses the page from the URL path and renders the header |
| `pages/` | Full pages: `CourseCatalogue` (also does the search, filtering and sorting), `CourseDetails`, `CreateAccountPage`, `RoleSelectionPage`, `InterestsPage`, `LoginPage`, `ComingSoon` |
| `components/` | Reusable UI parts that are used in more than one place, with the same names as in Figma: `Header`, `Footer`, `CourseCard`, `LevelTag`, `Button`, `FilterSelect`, `ModuleAccordion`, and the Get started parts (`ChoiceCard`, `TextField`, `Checkbox`). Smaller parts are written as plain HTML in the page that uses them |
| `assets/icons/` | Icons exported as SVG from Figma |
| `services/api.js` | All requests to the backend (Fetch API). Components never call `fetch` directly |
| `styles/tokens.css` | Design tokens exported from the Figma variables (colours, spacing, radius, typography, elevation, light and dark mode) |
| `styles/base.css` | Global styles, visible keyboard focus and the `.visually-hidden` helper |

Each component and page has its own CSS file next to it. Parts written as plain HTML are styled in the CSS file of the page that uses them. All styles use the design tokens instead of hard-coded values.

### Routes

| Path | Page |
| --- | --- |
| `/` | Course catalogue with search, topic, level and duration filters and sorting |
| `/courses/:id` | Course details with modules and lessons. After enrolling, the same page shows the enrolled overview with "Your next lesson" and progress |
| `/courses/:id/lessons/:lessonId` | Lesson (coming soon) |
| `/get-started` | Create account (step 1 of 3) |
| `/login` | Log in |
| `/learning-path`, `/my-learning` | Coming soon |

Links are normal `<a href>` elements, so the browser loads the new page. This is enough for the current number of pages; React Router is the natural next step when the app grows.

## Backend

The backend uses Node.js and Express and exposes a REST API that returns JSON.

| Folder / file | Responsibility |
| --- | --- |
| `server.js` | Starts the server, enables CORS and JSON, connects the routes |
| `routes/` | Which URL and HTTP method goes to which controller function |
| `controllers/` | Validates the request, chooses the status code and handles errors |
| `data/db.js` | Opens the database, turns on foreign keys, creates tables and seeds sample data the first time |
| `data/schema.sql` | The tables |
| `data/seed.js` | Sample data: the six courses from the Figma design and a test user |
| `config.js` | `TEST_USER_ID` – the seeded test user that every request acts as until real login exists |
| `data/coursesRepository.js` | All SQL for courses |
| `data/enrollmentsRepository.js` | All SQL for enrollments |

### API endpoints

| Method | Endpoint | Response |
| --- | --- | --- |
| GET | `/api/courses` | `200` with all courses, including `moduleCount` |
| GET | `/api/courses/:id` | `200` with one course, its modules, lessons and `enrolled: true/false` · `400` if the id is not a positive number · `404` if the course does not exist |
| POST | `/api/courses/:id/enrollment` | Enrolls the test user · `201` the first time, `200` if already enrolled · `400` / `404` as above |
| DELETE | `/api/courses/:id/enrollment` | The test user leaves the course; their progress in the course is deleted · `204` |

Server errors return `500` with a short error message; the details are only logged on the server.

## Data Storage

The data is stored in SQLite through the `better-sqlite3` library. The database file `backend/data/academy.db` is created automatically on first start and is listed in `.gitignore`, so it never ends up on GitHub.

```mermaid
erDiagram
    COURSES ||--o{ MODULES : has
    MODULES ||--o{ LESSONS : has
    USERS ||--o{ ENROLLMENTS : makes
    COURSES ||--o{ ENROLLMENTS : has
    USERS ||--o{ LESSON_PROGRESS : has
    LESSONS ||--o{ LESSON_PROGRESS : tracks

    COURSES {
        int id PK
        text title
        text description
        text level
        text topic
        text duration
    }
    MODULES {
        int id PK
        int course_id FK
        text title
        int position
    }
    LESSONS {
        int id PK
        int module_id FK
        text title
        text content
        int position
    }
    USERS {
        int id PK
        text name
        text email
        text role
    }
    ENROLLMENTS {
        int user_id FK
        int course_id FK
        text enrolled_at
    }
    LESSON_PROGRESS {
        int user_id FK
        int lesson_id FK
        text completed_at
    }
```

- Foreign keys, `UNIQUE` and `CHECK` constraints protect the data quality
- Every query uses parameters (`?`) to protect against SQL injection
- `enrollments` is used for enrolling in and leaving courses; leaving a course also deletes the matching rows in `lesson_progress` (in one transaction)
- `lesson_progress` will be filled when "Mark as complete" is built

## Privacy

- We only store what the features need: name, email and role for users, which courses they are enrolled in and which lessons they have completed
- Leaving a course deletes the progress in that course, so we do not keep data the user no longer wants
- The MVP uses one seeded test user instead of real accounts, so no passwords are stored
- The login and create account pages are UI only: nothing is sent or stored yet
- No tracking or third-party analytics

## Planned Development

- Lesson reader and "Mark as complete" with progress tracking
- My Learning and Learning Path pages
- "What you'll learn" and "Prerequisites" stored in the database
- Real Highcharts charts in the course previews
- Real authentication with hashed passwords, if it is in scope
- An admin view with course statistics for Highsoft

## Technical Decisions

The reasons behind the stack and the structure are documented as Architecture Decision Records in `docs/decisions.md`.

## Current Limitations

- There is one test user and no real login
- Links reload the page instead of using client-side routing
- Search and filtering happen in the browser, which is fine for six courses but should move to the API if the catalogue grows
