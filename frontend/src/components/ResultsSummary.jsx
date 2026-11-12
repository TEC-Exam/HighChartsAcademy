import "./ResultsSummary.css";

/*
 * ResultsSummary – matches "Results Summary" in Figma:
 * "6 courses" without filters, "3 courses found" when the user searches or filters.
 * role="status" makes screen readers announce the new count when it changes (WCAG 4.1.3).
 */
function ResultsSummary({ count, scope, found = true }) {
  const label = count === 1 ? "course" : "courses";

  return (
    <div className="results-summary">
      <p className="results-summary__count" role="status">
        {count} {label}
        {found && " found"}
      </p>
      {scope && <p className="results-summary__scope">{scope}</p>}
    </div>
  );
}

export default ResultsSummary;
