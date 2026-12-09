import "./ChoiceCard.css";

// A selectable card on the Get started steps.
// type "radio" = choose one (roles), "checkbox" = choose several (interests).
// layout "tile" = big card with text, "row" = small row.
function ChoiceCard({ type, name, value, checked, onChange, icon, title, description, layout = "tile" }) {
  let className = `choice-card ${layout}`;
  if (checked) {
    className += " selected";
  }

  return (
    <label className={className}>
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} />
      <img src={icon} alt="" className="choice-icon" />
      <span className="choice-title">{title}</span>
      {description && <span className="choice-description">{description}</span>}
    </label>
  );
}

export default ChoiceCard;