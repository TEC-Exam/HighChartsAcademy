import "./TextField.css";

/*
 * TextField – matches the "Input" component in Figma: a visible label, the input and an optional hint.
 * The hint is connected with aria-describedby so screen readers read it together with the field.
 */
function TextField({ id, label, hint, ...inputProps }) {
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div className="text-field">
      <label className="text-field__label" htmlFor={id}>
        {label}
      </label>
      <input className="text-field__input" id={id} aria-describedby={hintId} {...inputProps} />
      {hint && (
        <p className="text-field__hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}

export default TextField;
