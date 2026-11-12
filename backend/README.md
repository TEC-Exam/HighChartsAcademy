# Backend – Highcharts Academy

## Role
The backend is an Express server that reads course data from a SQLite database and sends it as JSON to the frontend.

## Tech stack
- Node.js
- Express
- CORS
- SQLite (through `better-sqlite3`)

## Folder structure
- `server.js` – starts the server and connects the routes
- `routes/` – defines the API endpoints (URLs and HTTP methods)
- `controllers/` – handles each request and response, including status codes and errors
- `data/` – everything that has to do with the database:
  - `db.js` – opens the database, turns on foreign keys, creates the tables and adds sample data the first time
  - `schema.sql` – the tables: `courses`, `modules`, `lessons`, `users`, `enrollments` and `lesson_progress`
  - `seed.js` – sample data: the six courses from the Figma design with modules and lessons, plus one test user
  - `coursesRepository.js` – all SQL queries for courses
  - `enrollmentsRepository.js` – all SQL queries for enrollments
- `config.js` – `TEST_USER_ID`, the seeded test user every request acts as until real login exists (ADR 006)

## Getting started
```bash
cd backend
npm install
node server.js
```
The server runs at http://localhost:3000

`npm install` is required the first time, and again whenever `package.json` changes, because the database library (`better-sqlite3`) must be installed.

The database file `data/academy.db` is created automatically the first time the server starts. It is listed in `.gitignore`, so it is never pushed to GitHub.

### Reset the database
Do this after `seed.js` or `schema.sql` has changed, or when you want fresh sample data. Stop the server (`Ctrl + C`), delete the database file and start again:
```bash
rm data/academy.db
node server.js
```

## API endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/courses | Returns all courses as JSON, including `moduleCount` |
| GET | /api/courses/:id | Returns one course with its modules, lessons and `enrolled: true/false`. `400` if the id is not a positive number, `404` if the course does not exist |
| POST | /api/courses/:id/enrollment | Enrolls the test user in the course. `201` the first time, `200` if already enrolled |
| DELETE | /api/courses/:id/enrollment | The test user leaves the course; their progress in that course is deleted. `204` |

Example response:
```json
[
  {
    "id": 1,
    "title": "Highcharts Fundamentals",
    "description": "Build your first interactive chart and learn the core options.",
    "level": "Beginner",
    "topic": "Chart basics",
    "duration": "1h 30m"
  }
]
```

Example response for `GET /api/courses/1` (shortened):
```json
{
  "id": 1,
  "title": "Highcharts Fundamentals",
  "level": "Beginner",
  "duration": "1h 30m",
  "modules": [
    {
      "id": 1,
      "title": "Introduction to Highcharts",
      "position": 1,
      "lessons": [
        { "id": 1, "title": "Welcome to Highcharts", "position": 1 }
      ]
    }
  ]
}
```

If something goes wrong on the server, the endpoints return status `500` with a short error message, for example `{ "error": "Could not load courses" }`.

## Security and privacy
- All SQL queries use parameters (`?`) instead of inserting values directly into the query text, which protects against SQL injection.
- The database stores only the data the features need (name, email and role for users). There are no passwords in the MVP; a seeded test user is used instead of login (see `docs/decisions.md`, ADR 006).

## Relationship to the frontend
The React frontend fetches course data from `GET /api/courses` and `GET /api/courses/:id` through `frontend/src/services/api.js`. CORS is enabled so the frontend on port 5173 can call the backend on port 3000. Both must run at the same time; if the backend is stopped, the course catalogue shows "Could not load courses."

## Planned
- Lesson progress: mark lessons as completed and show progress per course
- Admin statistics for Highsoft
