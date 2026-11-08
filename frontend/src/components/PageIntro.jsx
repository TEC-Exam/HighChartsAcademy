import "./PageIntro.css";

function PageIntro({ eyebrow, heading, text }) {
  return (
    <header className="page-intro">
      {eyebrow && <p className="page-intro__eyebrow">{eyebrow}</p>}
      <h1 className="page-intro__heading">{heading}</h1>
      {text && <p className="page-intro__text">{text}</p>}
    </header>
  );
}

export default PageIntro;
