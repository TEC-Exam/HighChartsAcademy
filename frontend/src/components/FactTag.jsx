import "./FactTag.css";

/*
 * FactTag – matches "Fact Tag" in Figma, e.g. "1h 30m" or "4 modules".
 * tone="success" is used for "Enrolled".
 */
function FactTag({ tone = "default", children }) {
  return <span className={`fact-tag fact-tag--${tone}`}>{children}</span>;
}

export default FactTag;
