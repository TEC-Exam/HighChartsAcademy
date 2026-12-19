# AI use

## Sara: Keep growing (backend), 13 December 2026

Tool: Claude (Anthropic)

What Claude helped with:
- Suggested code for the `path_position` column and for `GET /api/my-learning` (`myLearningRepository.js`, `myLearningController.js` and `routes/myLearning.js`)
- Suggested drafts of the learning outcomes for five courses
- Helped find and fix errors (a missing `countCompleted` and a file in the wrong folder)

What I did myself:
- Typed the code myself and tested it in the browser
- Read the learning outcomes and chose to use them
- Updated `schema.sql`, `seed.js` and `server.js`

## Sara: Keep growing (Learning Path frontend), 13–14 December 2026

Tool: ChatGPT (OpenAI)

How I used AI:

I used ChatGPT as a learning and development support tool throughout the implementation of the Learning Path page. My goal was not only to implement a functional page, but also to develop my understanding of React, API integration, frontend logic and responsive development.

Rather than simply copying and pasting generated code, I worked through the implementation step by step, carefully reviewing the suggested code, writing it myself and making an active effort to understand how and why it worked before moving on.

What ChatGPT helped with:
- Providing code suggestions, examples and technical explanations throughout the implementation
- Explaining how to retrieve and combine data from existing API endpoints
- Suggesting approaches to calculating course status, progress, total duration and course recommendations
- Providing guidance on reusing existing components, icons and design tokens
- Suggesting an approach to editing interests by reusing the existing onboarding page
- Assisting with responsive CSS, troubleshooting and testing
- Providing guidance on Git branch management and technical documentation

What I did myself:
- Used our existing Figma designs, design system and project requirements as the foundation for the implementation
- Wrote and implemented the code in VS Code, working through smaller sections at a time
- Carefully reviewed the suggested code and worked to understand its structure, logic and purpose
- Made decisions about the layout, visual details and functionality based on our designs and existing codebase
- Evaluated and adapted AI suggestions to maintain consistency with the team's technical architecture and coding practices
- Compared the implemented page with our Figma designs and refined the styling
- Manually tested the responsive layout on desktop, tablet and mobile, including light and dark mode
- Tested course navigation, dynamic progress, course completion and interest editing
- Verified that the existing onboarding flow remained functional
- Tested the API integration through PowerShell and verified that changes in the backend were reflected correctly in the frontend
- Checked the browser console for errors

Reflection:

Using AI as a development support tool allowed me to work through technical challenges while developing my own understanding of the implementation. I deliberately approached the process as a learning exercise rather than simply accepting generated solutions. Working incrementally helped me better understand how frontend components, API services, backend data and user interactions are connected.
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

## Sara: Keep growing (My Learning frontend), 14–16 December 2026

Tool: ChatGPT (OpenAI)

### How I used AI

I used ChatGPT as a learning and development support tool throughout the implementation of the My Learning page. I worked step by step, reviewing the suggested code before implementing it and making sure I understood what each part does and how it connects to the existing application.

The implementation was based on our existing Figma designs, design system, frontend components and backend architecture.

### What ChatGPT helped with

- Suggested code and explained how to fetch and combine data from existing API endpoints.
- Explained React state management, `useEffect`, conditional rendering and array methods.
- Helped structure the `MyLearning` page and the reusable `EnrolledCourseCard` component.
- Suggested logic for learning statistics, progress calculations, course filtering and next lesson recommendations.
- Helped implement course withdrawal, confirmation dialogs and frontend state updates.
- Suggested responsive CSS using existing design tokens and components.
- Helped implement loading, error and empty states.
- Provided guidance on functional testing, API testing, ESLint, production builds and Git workflows.
- Helped formulate the architecture documentation.

### What I did myself

- Implemented the page and components in VS Code, working through the code in smaller sections rather than treating it as a finished solution.
- Reviewed the suggested code and worked to understand the purpose of each function, state variable and API call.
- Evaluated and adapted the implementation to fit our existing project structure and Figma designs.
- Exported the chart illustrations from Figma and integrated them as SVG assets.
- Compared the implemented page with our designs and checked the responsive layouts for desktop, tablet and mobile.
- Tested the page in light and dark mode.
- Tested dynamic statistics, course progress, course completion, filtering, enrollment, course withdrawal and empty states.
- Used PowerShell to test API endpoints and simulate lesson completion, verifying that the frontend displayed the actual progress stored in the database.
- Verified that leaving a course deletes saved progress and that enrolling again starts the course at 0%.
- Checked the browser console and successfully ran ESLint and the production build.

### Reflection

Using AI as a step-by-step learning tool helped me develop a better understanding of React, API integration and the relationship between frontend state and backend data. Working through smaller sections of code allowed me to understand the implementation gradually, test individual features and evaluate how the suggested solutions fit our project.

Rather than relying on AI to produce a complete page in one step, I used it to support my own implementation, problem-solving and learning process.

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
