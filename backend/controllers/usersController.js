const { getUserById } = require("../data/usersRepository");
const { TEST_USER_ID } = require("../config");

// GET /api/users/me – the test user's name and email
function getCurrentUser(req, res) {
  try {
    const user = getUserById(TEST_USER_ID);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load the user" });
  }
}

module.exports = { getCurrentUser };