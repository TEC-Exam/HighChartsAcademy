const express = require("express");
const cors = require("cors");
const coursesRouter = require("./routes/courses");
const onboardingRouter = require("./routes/onboarding");
const myLearningRouter = require("./routes/myLearning");
const lessonsRouter = require("./routes/lessons");
const usersRouter = require("./routes/users");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/courses", coursesRouter);
app.use("/api/onboarding", onboardingRouter);
app.use("/api/my-learning", myLearningRouter);
app.use("/api/lessons", lessonsRouter);
app.use("/api/users", usersRouter);


// Start server
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
