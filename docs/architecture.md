# Highcharts Academy – Architecture

## Overview

Highcharts Academy is being developed as a fullstack
web application with a React frontend and a
Node.js/Express backend.

We use a separation of concerns approach to keep
the user interface, server logic, and data handling
organised.

## Current Architecture

```mermaid
flowchart TD
    A[User / Browser] --> B[CourseCatalogue page]
    B --> S[services/api.js]
    S -->|GET /api/courses| R[routes/courses.js]
    R --> C[controllers/coursesController.js]
    C --> D[data/courses.js]
    D --> C
    C -->|JSON response| S
    S --> B
    B --> E[CourseCard components displayed]
```

## Frontend

The frontend is built with React and Vite.

- `pages/` contains full pages, such as `CourseCatalogue.jsx`
- `components/` contains reusable UI elements, such as `CourseCard.jsx`
- `services/api.js` handles all requests to the backend using the Fetch API

## Backend

The backend uses Node.js and Express.
It provides the `GET /api/courses` endpoint,
which returns course data as JSON.

- `server.js` starts the server and connects the routes
- `routes/` defines the endpoints
- `controllers/` handles the logic for each request
- `data/` contains the course data

CORS is enabled for local development.

## Data Storage

Course data is currently stored in a JavaScript
array in `backend/data/courses.js`.

No database has been implemented yet. We plan to use
SQLite. Because data access is
kept in its own folder, only the data layer needs to
change when the database is added.

## Planned Development

- Introduce a database
- Add course details and lessons
- Implement enrolment and progress tracking
- Develop interactive learning exercises
- Plan authentication and access control
- Add an admin view with course statistics for Highsoft

## Technical Decisions

- React: reusable UI components
- Vite: simple local development setup
- Node.js and Express: JavaScript-based backend and REST API
- Separate frontend and backend: clearer responsibilities and easier collaboration
- Routes, controllers and data separated: each part has one responsibility, which makes the code easier to extend and test

## Current Limitations

The application currently displays three sample
courses. The API is read-only, course data is not
stored in a database, and user authentication has
not been implemented.