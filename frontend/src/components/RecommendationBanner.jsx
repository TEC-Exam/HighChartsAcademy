import "./RecommendationBanner.css";

/*
 * RecommendationBanner – matches "Recommendation Banner" in Figma.
 * For now it is the same tip for everyone (no tracking). Later it can use the interests
 * the user chooses during Get started.
 */
function RecommendationBanner({ title, text, href }) {
  return (
    <aside className="recommendation" aria-label="Recommendation">
      <svg className="recommendation__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
        <path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" />
      </svg>
      <div className="recommendation__text">
        <a className="recommendation__title" href={href}>
          {title}
        </a>
        <p className="recommendation__body">{text}</p>
      </div>
    </aside>
  );
}

export default RecommendationBanner;
