import "./Button.css";

// A link when it has an href, otherwise a normal button.
// variant is "primary" or "secondary".
function Button({ href, variant = "primary", children, ...rest }) {
  const className = `button ${variant}`;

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