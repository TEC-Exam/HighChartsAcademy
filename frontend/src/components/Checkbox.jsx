import "./Checkbox.css";

/* Checkbox – matches "Checkbox" in Figma (Checked = False / True). Uses a real <input type="checkbox">. */
function Checkbox({ id, children, ...inputProps }) {
  return (
    <div className="checkbox">
      <input className="checkbox__input" type="checkbox" id={id} {...inputProps} />
      <label className="checkbox__label" htmlFor={id}>
        {children}
      </label>
    </div>
  );
}

export default Checkbox;
