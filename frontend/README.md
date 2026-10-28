# Frontend – Highcharts Academy

## Role
The frontend is the user interface of the course portal. It shows the course catalogue, where users can see which courses are available, their level and how long they take. Later it will also show course details, lessons and user´s progress. 

## Tech stack
- React
- Vite
- CSS

## Folder structure
- `src/pages/` – full pages, e.g. `CourseCatalogue.jsx`
- `src/components/` – reusable UI elements, e.g. `CourseCard.jsx`
- `src/services/` – communication with the backend API (`api.js`)
- `src/App.jsx` – main component that connects the pages

## Getting started
```bash
cd frontend
npm install
npm run dev
```
The app runs at http://localhost:5173

## Relationship to the backend
The frontens gets its data from the backend API. `src/services/api.js`sends a request to `GET /api/courses`, and `src/pages/CourseCatalogue.jsx`shows the result as `CourseCard`comonents. The backend must run on http://localhost:3000 at the same time; if it is not running, the pages shows "Could not load courses."

## Design system
The interface follows our design system in Figma (colours, typography, spacing, light and dark mode). Each colour and spacing value in Figma has a CSS name, for example `--color-action-primary`. We plan to export these to a `tokens.css`file so the code uses the same values as the design. The components in `src/components/`will match the components in the design system, such as the course card, buttons and progress bar. 
Figma: (https://www.figma.com/design/kGm2Sc5h7a65XkW1mGWTGh/Kursportal-Highsoft?node-id=9-8&t=mq1cF7WH365jFqGk-1)