# Architecture Decision Records

This file records the main technical decisions in Highcharts Academy, why we made them, and what they cost us.
Each record follows the same format: **Context → Decision → Alternatives considered → Consequences**.

| # | Decision | Status |
|---|----------|--------|
| 001 | React + Vite for the frontend | Accepted |
| 002 | Node.js + Express for the backend (REST + JSON) | Accepted |
| 003 | SQLite with better-sqlite3 as the database | Accepted |
| 004 | Layered folder structure (routes / controllers / data) | Accepted |
| 005 | Design tokens as CSS custom properties, mirrored from Figma | Accepted |
| 006 | Test user instead of real login in the MVP | Accepted |
| 007 | Feature branches and pull requests on a protected `main` | Accepted |

---

## ADR 001 – React + Vite for the frontend

**Context**
The course portal has many repeated UI parts (course cards, lesson items, progress bars, buttons) and screens that change based on data from the API. Our design system in Figma is built as components with variants.

**Decision**
We use **React** for the user interface and **Vite** as the development server and build tool.

**Alternatives considered**
- *Plain HTML, CSS and JavaScript*: no build step, but we would have to update the DOM by hand and copy markup between pages.
- *Vue / Svelte*: good options, but nobody in the group had used them, and Highcharts has an official React wrapper (`highcharts-react-official`).
- *Create React App*: no longer maintained; Vite starts faster and has simpler configuration.

**Consequences**
- Components in code map one-to-one to components in Figma (e.g. `CourseCard`), which keeps design and code aligned.
- State (`useState`) and data loading (`useEffect`) make it straightforward to show loading, error and empty states.
- The project needs Node.js and a build step, and the group had to learn JSX and hooks.

---

## ADR 002 – Node.js + Express for the backend

**Context**
The frontend needs an API that returns courses, lessons, enrollments and progress. The group is most comfortable with JavaScript.

**Decision**
We use **Node.js with Express** and expose a **REST API that returns JSON** under `/api/...`. CORS is enabled so the frontend (port 5173) can call the backend (port 3000) during development.

**Alternatives considered**
- *Python + Flask*: also lightweight, but it would mean two languages in one project and more context-switching for a small team.
- *No backend (JSON files in the frontend)*: simpler, but it cannot save enrollments or progress, and it would not meet the course requirement for an API and a database.

**Consequences**
- One language (JavaScript) across the whole stack, so all three group members can work on both parts.
- Express is minimal, so we have to choose our own structure (see ADR 004).
- Clear REST endpoints (`GET /api/courses`) are easy to test in the browser and to document.

---

## ADR 003 – SQLite with better-sqlite3

**Context**
The portal stores courses, modules, lessons, users, enrollments and lesson progress. The data is relational (a course has modules, a module has lessons, a user has progress on lessons).

**Decision**
We use **SQLite** through the **better-sqlite3** library. The schema lives in `backend/data/schema.sql`, sample data in `backend/data/seed.js`, and the database file is created automatically on first start.

**Alternatives considered**
- *PostgreSQL / MySQL*: more realistic for production, but every group member would need to install and run a database server.
- *MongoDB*: our data has clear relations, which fit a relational database better.
- *JSON file*: no relations, no constraints and a risk of corrupt data when writing.

**Consequences**
- Zero setup: `npm install` and `npm start` are enough, which makes it easy for the group and the examiner to run the project.
- Foreign keys, `UNIQUE` and `CHECK` constraints protect data quality.
- All queries use **parameters (`?`)**, which protects against SQL injection.
- The database file (`*.db`) is in `.gitignore`, so no personal data ends up on GitHub.
- SQLite is not built for many simultaneous writers; if the portal went to production we would switch to PostgreSQL. Because all SQL is in the repository layer (ADR 004), that change would be contained.

---

## ADR 004 – Layered folder structure

**Context**
In the first version, routes, logic and data lived in the same files. That made the code hard to read and hard to change, for example when we replaced hard-coded data with a database.

**Decision**
We separate responsibilities (*separation of concerns*):

```
backend/
  routes/        which URL goes to which function
  controllers/   handles the request and response, status codes, errors
  data/          database connection, schema, seed data and repositories (all SQL)

frontend/src/
  pages/         full screens (e.g. CourseCatalogue)
  components/    reusable UI parts (e.g. CourseCard)
  services/      all calls to the API (api.js)
  styles/        design tokens and global styles
```

**Alternatives considered**
- *Everything in `server.js` / `App.jsx`*: quick at the start, but it grows into files that are hard to work on in parallel.

**Consequences**
- We proved the benefit when moving from `data/courses.js` to SQLite: only the data layer and one line in the controller changed; routes and frontend stayed the same.
- Several people can work in different folders at the same time with fewer merge conflicts.
- More files to navigate, so we document the structure in the READMEs and `architecture.md`.

---

## ADR 005 – Design tokens as CSS custom properties, mirrored from Figma

**Context**
The design system in Figma uses variables in two layers: *primitives* (raw colours such as `brand/600`) and *semantic tokens* (such as `action/primary`), with **Light** and **Dark** modes. Without a shared source, colours and spacing in code drift away from the design.

**Decision**
`frontend/src/styles/tokens.css` defines every Figma variable as a **CSS custom property** with the same name as its code syntax in Figma (e.g. `var(--color-action-primary)`). Components use **only semantic tokens**, never hex values. Each component and page has its own CSS file.

Dark mode follows the user's system setting (`prefers-color-scheme`) and can be overridden with `data-theme="light"` or `data-theme="dark"` on `<html>`.

**Alternatives considered**
- *Tailwind CSS*: fast, but the class names would not match our Figma tokens, and it adds another tool to learn.
- *CSS-in-JS (styled-components)*: ties styling to React and makes the tokens harder to reuse.
- *Hard-coded values*: quick at first, but dark mode would mean rewriting every component.

**Consequences**
- Developers can copy the token name straight from Figma Dev Mode into the CSS.
- Dark mode works without changing any component; only token values change.
- Contrast is checked once at token level (WCAG 2.1 AA) instead of in every component.
- When a token changes in Figma, `tokens.css` must be updated by hand.

---

## ADR 006 – Test user instead of real login in the MVP

**Context**
Enrollments and progress need to belong to a user. Real authentication (passwords, sessions, password reset) is a large job and means handling sensitive personal data.

**Decision**
For the MVP, the backend uses one **seeded test user** (id 1). We store only the data the features need: name, email and role. No passwords, no tracking and no third-party analytics.

**Alternatives considered**
- *Own login with hashed passwords*: realistic, but takes time away from the main user flow and increases the privacy risk.
- *Login with GitHub/Google (OAuth)*: depends on external accounts and shares data with a third party.

**Consequences**
- We can build and demonstrate the full flow (find course → enroll → complete lessons → see progress) within the time we have.
- Follows *privacy by design* and GDPR data minimisation and purpose limitation.
- Not ready for real users; authentication is listed as future work.

---

## ADR 007 – Feature branches and pull requests on a protected `main`

**Context**
Three people write code in the same repository, and `main` must always work for demos and check-ins.

**Decision**
All work happens on short-lived branches (`feature/...`, `refactor/...`, `docs/...`) and is merged into `main` through a **pull request** that another group member reviews and approves.

**Alternatives considered**
- *Everyone pushes to `main`*: faster, but one mistake breaks the project for everyone, and there is no review.

**Consequences**
- `main` stays runnable, and the PR history shows who did what and why.
- Code review spreads knowledge across the group.
- Takes a little more time per change, and small changes have to wait for a review.
