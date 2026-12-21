# Backend – Highcharts Academy

## Role
The backend is an Express server. It reads and saves data in a SQLite database and sends it as JSON to the frontend.

## Tech stack
- Node.js
- Express
- CORS
- SQLite (through `better-sqlite3`)

## Folder structure
- `server.js` – starts the server and connects the routes
- `config.js` – `TEST_USER_ID`, the seeded test user every request acts as (ADR 006)
- `routes/` – the API endpoints (URLs and HTTP methods)
- `controllers/` – handle each request: check the input, choose the status code and handle errors
- `data/` – everything that has to do with the database:
  - `db.js` – opens the database, turns on foreign keys, creates the tables and adds sample data the first time
  - `schema.sql` – the tables: `courses`, `learning_outcomes`, `modules`, `lessons`, `users`, `enrollments`, `lesson_progress`, `roles` and `interests`
  - `seed.js` – sample data: the courses from the Figma design with modules and lessons, the roles and interests for Get started, and one test user (Markus Larsen)
  - `coursesRepository.js` – SQL queries for courses, modules and lessons in a course
  - `enrollmentsRepository.js` – SQL queries for enrolling in and leaving a course
  - `lessonsRepository.js` – SQL queries for one lesson and its content
  - `progressRepository.js` – SQL queries for completed lessons
  - `myLearningRepository.js` – SQL queries for the My Learning overview
  - `onboardingRepository.js` – SQL queries for the roles and interests in Get started
  - `usersRepository.js` – SQL queries for the test user

## Getting started
```bash
cd backend
npm install
node server.js
```
The server runs at http://localhost:3000

The database file `data/academy.db` is created automatically the first time the server starts. It is listed in `.gitignore`, so it is never pushed to GitHub.

### Reset the database
Do this after `seed.js` or `schema.sql` has changed, or when you want fresh sample data. Stop the server (`Ctrl + C`), delete the database file and start again:
```bash
rm data/academy.db
node server.js
```

## API endpoints

### Courses
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/courses | All courses |
| GET | /api/courses/:id | One course with its modules and lessons. Each lesson has `completed: true/false`, and the course has `enrolled: true/false`. `400` if the id is not a positive number, `404` if the course does not exist |
| POST | /api/courses/:id/enrollment | Enrolls the test user. `201` the first time, `200` if already enrolled |
| DELETE | /api/courses/:id/enrollment | The test user leaves the course, and their progress in it is deleted (decision 010). `204` |

### Lessons and progress
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/lessons/:id | One lesson with its content. `400` if the id is not a positive number, `404` if it does not exist |
| POST | /api/lessons/:id/completion | Marks the lesson as completed for the test user. `201` the first time, `200` if it was already completed. `400` for an invalid id, `404` if the lesson does not exist |
| GET | /api/my-learning | The test user's enrolled courses with progress and next lesson |

### User and Get started
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/users/me | Name and email of the test user |
| GET | /api/onboarding | The roles and interests shown in Get started |

Example response for `GET /api/courses/1` (shortened):
```json
{
  "id": 1,
  "title": "Highcharts Fundamentals",
  "level": "Beginner",
  "enrolled": true,
  "modules": [
    {
      "id": 1,
      "title": "Introduction to Highcharts",
      "position": 1,
      "lessons": [
        { "id": 1, "title": "Welcome to Highcharts", "position": 1, "completed": true }
      ]
    }
  ]
}
```

If something goes wrong on the server, the endpoints return status `500` with a short error message, for example `{ "error": "Could not load courses" }`.

## Security and privacy
- All SQL queries use parameters (`?`) instead of inserting values directly into the query text. This protects against SQL injection.
- The database stores only what the features need. There are no passwords: one seeded test user is used instead of login (ADR 006).
- When a user leaves a course, their progress in it is deleted (decision 010).

## Relationship to the frontend
The frontend calls all endpoints through `frontend/src/services/api.js`. CORS is enabled so the frontend on port 5173 can call the backend on port 3000. Both must run at the same time; if the backend is stopped, the pages show an error message such as "Could not load courses".