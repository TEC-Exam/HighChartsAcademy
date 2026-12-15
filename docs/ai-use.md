# AI use

## Sara: Keep growing (backend), 13 December 2026

Tool: Claude (Anthropic)

What Claude helped with:
- Suggested the code for the `path_position` column and for `GET /api/my-learning` (`myLearningRepository.js`, `myLearningController.js` and `routes/myLearning.js`)
- Suggested drafts of the learning outcomes for five courses
- Helped find and fix errors (a missing `countCompleted` and a file in the wrong folder)

What I did myself:
- Typed the code myself and tested it in the browser
- Read the learning outcomes and chose to use them
- Updated `schema.sql`, `seed.js` and `server.js`

## Maja: Learn and practice (backend), 13 December 2026

Tool: Claude (Anthropic)

What Claude helped with:
- Suggested the code for `GET /api/lessons/:id` (`lessonsRepository.js`, `lessonsController.js` and the new route in `routes/lessons.js`)
- Suggested the format for the lesson text and how to add it in `seed.js`
- Helped find and fix a missing bracket in `seed.js`

What I did myself:
- Added the code to the files and read through what each part does
- Chose the lesson text from our Figma prototype
- Tested the endpoint in the browser, including `400` and `404`

## Maja: Learn and practice (lesson reader), 15 December 2026

Tool: Claude (Anthropic)

What Claude helped with:
- Wrote the code for the lesson reader (`LessonReader.jsx` and `LessonReader.css`) and the chart (`LessonChart.jsx` and `LessonChart.css`), based on our Figma prototype
- Wrote the changes in `api.js`, `App.jsx`, `ModuleAccordion.jsx` and `seed.js`
- Suggested the text for `architecture.md` and this section
- Found out that I was working in two copies of the project

What I did myself:
- Decided that the chart from Figma should be in the lesson
- Added the code to the project and installed Highcharts
- Tested the page in the browser