# Highcharts Academy

Our First Year Industry Project (TEC1003).

A course portal for Highcharts Academy, developed as a student project with Highsoft as the case owner. Users can find a course, enroll, work through the lessons and follow their progress.

## Status

The MVP is finished. It covers the core flow: **find, start and follow a course**.

### Implemented
- Course catalogue
- Course page with modules, lessons and progress ("Start course" / "Continue learning")
- Enroll in and leave a course (leaving asks for confirmation and deletes the progress)
- Lesson reader with a Highcharts example chart
- Lesson completion page with progress and the next step
- My Learning: enrolled courses, progress and next lesson
- Learning Path: a suggested order of courses
- Get started: choose role and interests
- Profile with light, dark and default theme
- Login and registration pages (visual only, see below)

### Not built
- Real login and user accounts. One seeded test user is used instead (`docs/decisions.md`, ADR 006)
- Insights page for Highsoft
- Account and privacy settings on the profile page
- Automated tests

## Tech stack
- **Frontend:** React, Vite, CSS, Highcharts (`highcharts-react-official`)
- **Backend:** Node.js, Express, CORS
- **Database:** SQLite through `better-sqlite3`
- **Version control:** Git and GitHub

## Project structure
- `frontend/` – React application (see `frontend/README.md`)
- `backend/` – Express server, API and database (see `backend/README.md`)
- `docs/` – architecture, decisions and AI use

## Getting started

### Prerequisites
- Node.js
- npm

### 1. Start the backend
```bash
cd backend
npm install
node server.js
```
The backend runs at http://localhost:3000. The database is created with sample data the first time it starts.

### 2. Start the frontend
Open a second terminal from the project root:
```bash
cd frontend
npm install
npm run dev
```
The frontend runs at http://localhost:5173

Both servers must run at the same time.

**After pulling changes:** if `backend/data/schema.sql` or `seed.js` has changed, stop the backend, delete `backend/data/academy.db` and start the backend again.

## Documentation
- `docs/architecture.md` – how the frontend, API and database fit together
- `docs/decisions.md` – the decisions we made and why
- `docs/ai-use.md` – how we used AI in the project
- API endpoints: see `backend/README.md`
- Figma: https://www.figma.com/design/kGm2Sc5h7a65XkW1mGWTGh/Kursportal-Highsoft

## Team
Maja, Adele and Sara.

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
| `feature/` | New functionality | `feature/lesson-completion` |
| `fix/` | Bug fixes | `fix/card-height` |
| `docs/` | Documentation | `docs/decisions` |
| `refactor/` | Restructuring without new behaviour | `refactor/structure-and-docs` |

### Commit messages
- Written in English, in the imperative: *Add*, *Fix*, *Update*, *Remove*
- Describe what the change does, in under about 70 characters

### Pull requests
- Explain **what** changed and **how to test it**
- The reviewer runs the project locally and checks that it still works
- Keep PRs small so they are quick to review

### Code style
- Use the design tokens in `frontend/src/styles/tokens.css` for colours, spacing, radius and typography. No hard-coded colours.
- One CSS file per component or page, next to the component
- Component names in code match the component names in Figma
- All SQL queries use parameters (`?`), never string concatenation