const express = require("express");
const { getOnboardingOptions } = require("../controllers/onboardingController");

const router = express.Router();

router.get("/", getOnboardingOptions);

module.exports = router;