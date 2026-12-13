# Decisions

The main technical decisions in the project, and why we made them.
If we change a decision, we update it here.

| # | Decision |
| --- | --- |
| 001 | React + Vite for the frontend |
| 002 | Node.js + Express for the backend |
| 003 | SQLite as the database |
| 004 | Routes, controllers and repositories in separate folders |
| 005 | Colours and spacing from Figma as CSS variables |
| 006 | One test user instead of real login |
| 007 | Branches and pull requests |
| 008 | Search and filtering in the browser |
| 009 | Simple routing without React Router |
| 010 | Enroll and leave on the course page |
| 011 | Get started choices only in the browser |
| 012 | Simpler frontend after WR4 |

## 001 – React + Vite for the frontend

**Decision:** We use React with Vite.
**Why:** The design has many parts that repeat, like course cards and buttons. React lets us write them once. Vite is quick to start.
**Downside:** We had to learn JSX, `useState` and `useEffect`.

## 002 – Node.js + Express for the backend

**Decision:** We use Express and a REST API that returns JSON.
**Why:** The whole project is in JavaScript, so everyone can work on both frontend and backend.
**Downside:** Express does not decide the folder structure for us (see 004).

## 003 – SQLite as the database

**Decision:** We use SQLite with the `better-sqlite3` library.
**Why:** It needs no database server, so the project runs with `npm install` and `node server.js`. Our data has clear relations (a course has modules, a module has lessons), which fits SQL.
**Downside:** When `schema.sql` or `seed.js` changes, everyone has to delete their `academy.db`. SQLite is not made for many users at the same time.

## 004 – Routes, controllers and repositories in separate folders

**Decision:** The backend has `routes/` (which URL), `controllers/` (status codes and errors) and `data/` (all SQL).
**Why:** Each layer has one job. When we added new tables, only the data layer and one controller changed.
**Downside:** More files to keep track of.

## 005 – Colours and spacing from Figma as CSS variables

**Decision:** `tokens.css` has the Figma variables as CSS variables, for example `var(--color-action-primary)`. We do not use hex colours in the components.
**Why:** Code and design use the same names, and dark mode works by changing the variables only.
**Downside:** When a variable changes in Figma, we have to update `tokens.css` by hand.

## 006 – One test user instead of real login

**Decision:** Everyone acts as the same test user. The log in and create account pages are only design, nothing is saved.
**Why:** Real login with passwords takes a lot of time and is a privacy risk. We store as little personal data as possible.
**Downside:** The app is not ready for real users.

## 007 – Branches and pull requests

**Decision:** We work on our own branches and merge into `main` with a pull request that someone else approves.
**Why:** `main` always works, and we can see who changed what.
**Downside:** GitHub cannot force this in our free private repository, so it is a group rule.

## 008 – Search and filtering in the browser

**Decision:** The frontend gets all courses once and searches, filters and sorts them in `CourseCatalogue.jsx`. The duration in minutes comes from the database.
**Why:** With six courses this is fast and simple, and the results update while you type.
**Downside:** With many courses we would move filtering to the API.

## 009 – Simple routing without React Router

**Decision:** `App.jsx` chooses the page from the URL, and links are normal `<a href>`.
**Why:** We only have a few pages, so we do not need another library.
**Downside:** The whole page reloads when you click a link. We will use React Router if the app grows.

## 010 – Enroll and leave on the course page

**Decision:** The same page (`/courses/:id`) shows the course before and after you enroll. Leaving a course also deletes your progress in it.
**Why:** One address per course. We do not keep data the user no longer wants.
**Downside:** Progress is lost if you leave by mistake, so we ask first.

## 011 – Get started choices only in the browser

**Decision:** Role and interests are optional and saved in `sessionStorage`, not on the server. The choices themselves come from the database.
**Why:** We do not store personal data before there is real login.
**Downside:** The choices are gone when the tab is closed.

## 012 – Simpler frontend after WR4

**Decision:** The site looks and works the same, but the code is simpler. Small parts used only once are plain HTML in the page. Content that was hard-coded (durations, button texts, learning outcomes, roles and interests) is now in the database. Icons are files from Figma, and we use built-in HTML like `<details>` and `required`.
**Why:** At WR4 we got feedback that the frontend had a lot of hard-coded content and was more advanced than we could explain. Some of it was made with AI (see `ai-bruk.md`).
**Downside:** It took time to rewrite, and some small details look slightly different from before.