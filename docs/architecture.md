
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
    A[User / Browser] --> B[React Frontend]
    B -->|GET /api/courses| C[Express Backend]
    C --> D[Temporary Course Data]
    D --> C
    C -->|JSON response| B
    B --> E[Course Cards Displayed]
```

## Frontend

The frontend is built with React and Vite.
It displays course information and sends requests
to the backend using the Fetch API.

## Backend

The backend uses Node.js and Express.
It provides the GET /api/courses endpoint,
which returns course data as JSON.

CORS is enabled for local development.

## Data Storage

Course data is currently stored in a JavaScript
array inside server.js.

No database has been implemented yet.

## Planned Development

- Introduce persistent data storage
- Separate API routes and controllers
- Add course details and lessons
- Implement enrolment and progress tracking
- Develop interactive learning exercises
- Plan authentication and access control

## Technical Decisions

- React: reusable UI components
- Vite: simple local development setup
- Node.js and Express: JavaScript-based backend and REST API
- Separate frontend and backend: clearer responsibilities and easier collaboration

## Current Limitations

The application currently displays three sample
courses. The API is read-only, course data is not
stored in a database, and user authentication has
not been implemented.
