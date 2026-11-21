import Button from "../components/Button";

// Shown for pages that are not built yet, e.g. My Learning
function ComingSoon({ title }) {
  return (
    <main className="academy">
      <h1>{title}</h1>
      <p className="status-message">This page is designed but not built yet. It is coming soon.</p>
      <Button href="/" variant="secondary">
        Back to all courses
      </Button>
    </main>
  );
}

export default ComingSoon;
