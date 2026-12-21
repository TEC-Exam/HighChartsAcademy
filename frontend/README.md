# Frontend – Highcharts Academy

## Role
The frontend is the user interface of the course portal. Users can find a course, enroll, read the lessons, mark them as completed and follow their progress.

## Tech stack
- React
- Vite
- CSS
- Highcharts (`highcharts` and `highcharts-react-official`) for the charts in the lessons

## Folder structure
- `src/App.jsx` – chooses which page to show based on the URL, and applies the saved theme
- `src/pages/` – full pages, e.g. `CourseCatalogue.jsx`, `CourseDetails.jsx`, `LessonReader.jsx`, `LessonCompletion.jsx`, `MyLearning.jsx`, `ProfilePage.jsx`
- `src/components/` – UI elements used on several pages, e.g. the header, footer and `ModuleAccordion`
- `src/services/api.js` – all calls to the backend API
- `src/styles/` – `tokens.css` (colours, spacing, radius and typography from Figma) and shared styles

## Pages
| URL | Page |
| --- | --- |
| `/` | Course catalogue |
| `/courses/:id` | Course page with modules, lessons and progress |
| `/courses/:id/lessons/:lessonId` | Lesson reader |
| `/courses/:id/lessons/:lessonId/complete` | Lesson completion |
| `/my-learning` | My Learning |
| `/learning-path` | Learning Path |
| `/profile` | Profile and theme |
| `/get-started` | Get started, step 1: create account (visual only) |
| `/get-started/role` | Get started, step 2: choose role |
| `/get-started/interests` | Get started, step 3: choose interests |
| `/edit-interests` | Edit interests |
| `/login` | Login (visual only) |

Any other URL shows the course catalogue.

## Getting started
```bash
cd frontend
npm install
npm run dev
```
The app runs at http://localhost:5173

The backend must run on http://localhost:3000 at the same time (see `backend/README.md`). If it is not running, the pages show an error message such as "Could not load courses". To use another backend address, set `VITE_API_URL`.

## Saved in the browser
- The theme (light, dark or default) is saved in `localStorage`
- The role and interests from Get started are saved in `sessionStorage`, so they are gone when the tab is closed

## Design system
The interface follows our design system in Figma. The colours, spacing, radius and typography are CSS variables in `src/styles/tokens.css`, with the same names as in Figma (for example `--color-action-primary`). Light and dark mode use the same variable names with different values, switched with `data-theme` on the `<html>` element.

Figma: https://www.figma.com/design/kGm2Sc5h7a65XkW1mGWTGh/Kursportal-Highsoft?node-id=9-8