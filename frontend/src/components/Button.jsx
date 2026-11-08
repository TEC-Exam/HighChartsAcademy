import "./Button.css";

/*
 * Button – renders a link (<a>) when it has an href, otherwise a <button>.
 * variant: "primary" (Button Primary in Figma) or "secondary" (Button Secondary).
 */
function Button({ href, variant = "primary", children, ...rest }) {
  const className = `button button--${variant}`;

  if (href) {
    return (
      <a className={className} href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  );
}

export default Button;
