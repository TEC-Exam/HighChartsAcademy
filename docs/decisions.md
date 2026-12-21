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
| 013 | Progress saved per lesson |
| 014 | Lesson content as plain text in the database |
| 015 | Highcharts only in the lessons |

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
**Why:** At WR4 we got feedback that the frontend had a lot of hard-coded content and was more advanced than we could explain. Some of it was made with AI (see `ai-use.md`).
**Downside:** It took time to rewrite, and some small details look slightly different from before.

## 013 – Progress saved per lesson

**Decision:** The table `lesson_progress` stores one row for each lesson the test user has completed. `POST /api/lessons/:id/completion` saves it with `INSERT OR IGNORE`. The course page, Lesson completion and My Learning count the progress from these rows.
**Why:** One table gives all the pages the same numbers. Completing the same lesson twice does nothing, so the progress is never counted twice.
**Downside:** We only know if a lesson is completed, not how far into it the user got.

## 014 – Lesson content as plain text in the database

**Decision:** Each lesson's text is stored in `LESSONS.content` with a few simple marks: `## ` for headings, `~~~` around code, `> ` for the key takeaway and `[chart]` for the chart. The Lesson reader turns these into HTML.
**Why:** The content is in the database like the rest of the courses, and we did not need an editor or a Markdown library.
**Downside:** Only these few formats are supported.

## 015 – Highcharts only in the lessons

**Decision:** The lessons show a real Highcharts chart. My Learning uses static chart images, and the other pages have no chart preview, although the Figma design has one on most screens.
**Why:** A real chart is most useful in the lesson, where the user learns how the chart is built from the code next to it. On the other pages the charts are only previews, so static images exported from Figma were enough. This kept the code simpler and let us use our time on the core flow: find, start and follow a course.
**Downside:** Some screens look different from the Figma design.