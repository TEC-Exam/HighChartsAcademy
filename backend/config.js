// Shared settings for the backend.

// The MVP has no real login yet, so every request acts as the seeded test user (Markus).
// See docs/decisions.md, ADR 006. When login is added, this comes from the session instead.
const TEST_USER_ID = 1;

module.exports = { TEST_USER_ID };
