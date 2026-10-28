# Backend – Highcharts Academy

## Role
The backend is an Express server that sends course data as JSON to the frontend. Right now it serves three sample courses from `data/courses.js`. 

## Tech stack
- Node.js
- Express
- CORS

## Folder structure
- `server.js` – starts the server and connects the routes
- `routes/` – defines the API endpoints (URLs and HTTP methods)
- `controllers/` – handles the logic for each request
- `data/` – temporary course data (will be replaced by a database)

## Getting started
```bash
cd backend
npm install
node server.js
```
The server runs at http://localhost:3000

## API endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/courses | Returns all courses as JSON |

Example response:
```json
[
  { "id": 1, "title": "Highcharts Fundamentals", "level": "Beginner", "duration": "1h 30m" }
]
```

## Relationship to the frontend
The React frontend fetches course data from `GET /api/courses`through `frontend/src/services/api.js`. CORS is enabled so the frontend on port 5173 can call the backend on port 3000. Both must run at the same time; if the backend is stopped, the course catalogue shows "Could not load courses."

## Planned
- Database: SQLite – it needs no separate server, is easy for all three of us to run locally, and is enough for the amount of data in our scope. Course, user and progress data will be stored there instead of in `data/courses.js`. 
- More endpoints: enrolment, lesson progress, user accounts and admin statistics