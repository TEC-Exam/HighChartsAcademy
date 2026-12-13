
Our First Year Industry Project


# Highcharts Academy

A digital learning platform developed as a student
project in collaboration with Highsoft.

The goal is to create an accessible and user-friendly
course portal where users can discover courses,
develop new skills, and track their learning progress.

## Project Status

This project is currently in the early development phase.

### Implemented
- GitHub repository and project structure
- React frontend using Vite
- Node.js backend using Express
- REST API endpoint: GET /api/courses
- Frontend fetching and displaying course data
- Basic responsive course card layout

### Planned Features
- Searchable and filterable course catalogue
- Course details and lesson structure
- Course enrolment
- Learning progress tracking
- Interactive learning exercises
- User dashboard
- Admin dashboard

## Tech Stack

### Frontend
- React
- Vite
- CSS

### Backend
- Node.js
- Express
- CORS

### Data
- Temporary course data stored in the backend
- Database solution to be decided

### Version Control
- Git and GitHub

## Project Structure

- `frontend/` - React application and user interface
- `backend/` - Express server and API
- `docs/` - Technical documentation
- `README.md` - Project overview and setup instructions

See `frontend/README.md` and `backend/README.md` for details about each part.

## Getting Started

### Prerequisites
- Node.js
- npm

### 1. Clone the repository

Clone the repository from GitHub and open
the project folder in VS Code.

### 2. Start the backend

Open a terminal:

```bash
cd backend
npm install
node server.js
```

The backend runs at:
http://localhost:3000

### 3. Start the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:
http://localhost:5173

Both servers must be running for the course
catalogue to load data.

**After pulling changes:** if `backend/data/schema.sql` or `seed.js` has changed, delete `backend/data/academy.db` and start the backend again. The database is then created with the new tables.

## API Endpoints

### GET /api/courses

Returns a JSON array of available courses.

Example response:

```json
{
  "id": 1,
  "title": "Highcharts Fundamentals",
  "level": "Beginner",
  "duration": "1h 30m"
}
```

The endpoint currently returns an array containing
three sample courses.

## Architecture

The project separates frontend and backend
responsibilities.

The React frontend sends HTTP requests to the
Express backend, which returns course data as JSON.

The frontend then displays the data as course cards.

See `docs/architecture.md` for further details.

## Next Steps

- Improve frontend component structure
- Introduce a database
- Implement additional API endpoints
- Develop course and lesson functionality
- Connect the interface to the Figma design
- Add testing and accessibility improvements

## Team

Developed by a team of three students, Maja, Adele & Sara.
```


## Contributing

We are three people working in the same repository, so we follow these rules to keep `main` working at all times.

### Workflow
1. Update `main` before you start: `git checkout main` and `git pull`
2. Create a new branch for each change: `git checkout -b <type>/<short-name>`
3. Commit small, focused changes
4. Push the branch and open a pull request (PR) into `main`
5. **Another group member reviews and approves the PR before it is merged. Nobody merges their own PR without approval.**
6. Delete the branch after merging

GitHub cannot enforce branch protection on a private repository in a free organization, so the review rule is an agreement within the group.

### Branch names
| Prefix | Use for | Example |
| --- | --- | --- |
| `feature/` | New functionality | `feature/search-and-filter` |
| `fix/` | Bug fixes | `fix/card-height` |
| `docs/` | Documentation | `docs/decisions` |
| `refactor/` | Restructuring without new behaviour | `refactor/structure-and-docs` |

### Commit messages
- Written in English, in the imperative: *Add*, *Fix*, *Update*, *Remove*
- Describe what the change does, in under about 70 characters
- Example: `Add page intro, level tags and course card button from Figma components`

### Pull requests
- Explain **what** changed and **how to test it**
- The reviewer runs the project locally (see Getting started) and checks that it still works
- Keep PRs small so they are quick to review

### Code style
- Use the design tokens in `frontend/src/styles/tokens.css` for colours, spacing, radius and typography. No hard-coded colours.
- One CSS file per component or page, next to the component
- Component names in code match the component names in Figma (e.g. `CourseCard`, `LevelTag`)
- All SQL queries use parameters (`?`), never string concatenation
