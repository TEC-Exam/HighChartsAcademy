const { getRoles, getInterests } = require("../data/onboardingRepository");

// GET /api/onboarding – the roles and interests for the Get started steps
function getOnboardingOptions(req, res) {
  try {
    res.json({ roles: getRoles(), interests: getInterests() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load the Get started options" });
  }
}

module.exports = { getOnboardingOptions };