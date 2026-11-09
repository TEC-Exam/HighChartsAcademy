import "./CtaBanner.css";

/* CtaBanner – matches "CTA Banner" in Figma: closing call to action at the bottom of a page. */
function CtaBanner({ title, text, children }) {
  return (
    <section className="cta-banner">
      <h2 className="cta-banner__title">{title}</h2>
      <p className="cta-banner__text">{text}</p>
      {children}
    </section>
  );
}

export default CtaBanner;
