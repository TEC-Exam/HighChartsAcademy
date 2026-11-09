import Button from "../components/Button";

/* Placeholder for pages that are designed in Figma but not built in code yet. */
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
