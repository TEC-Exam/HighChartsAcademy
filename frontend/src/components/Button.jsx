import "./Button.css";

/*
 * Button – renders a link (<a>) when it has an href, otherwise a <button>.
 * variant: "primary" (Button Primary in Figma) or "secondary" (Button Secondary).
 * showIcon: adds the arrow from Figma ("Show icon" property).
 */
function Button({ href, variant = "primary", showIcon = false, children, ...rest }) {
  const className = `button button--${variant}`;
  const content = (
    <>
      {showIcon && (
        <svg className="button__icon" viewBox="0 0 20 20" aria-hidden="true">
          <line x1="4" y1="10" x2="16" y2="10" />
          <polyline points="11,5 16,10 11,15" />
        </svg>
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <a className={className} href={href} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className} {...rest}>
      {content}
    </button>
  );
}

export default Button;
