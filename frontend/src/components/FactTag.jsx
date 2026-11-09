import "./FactTag.css";

/* FactTag – matches "Fact Tag" in Figma, e.g. "1h 30m" or "4 modules". */
function FactTag({ children }) {
  return <span className="fact-tag">{children}</span>;
}

export default FactTag;
