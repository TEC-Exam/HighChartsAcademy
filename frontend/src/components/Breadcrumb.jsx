import "./Breadcrumb.css";

/* Breadcrumb – matches "Breadcrumb" in Figma: a link back, then the current page as plain text. */
function Breadcrumb({ parentLabel, parentHref, current }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb__list">
        <li>
          <a className="breadcrumb__link" href={parentHref}>
            {parentLabel}
          </a>
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

export default Breadcrumb;
