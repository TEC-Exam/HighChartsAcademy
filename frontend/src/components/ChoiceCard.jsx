import ChoiceIcon from "./ChoiceIcon";
import "./ChoiceCard.css";

/*
 * ChoiceCard – the selectable cards on the Get started steps.
 * It is a real radio button (choose one) or checkbox (choose several) with the whole card as its label,
 * so it works with keyboard, screen readers and mouse.
 * layout="tile" = role cards (icon, title, text), layout="row" = interest rows.
 */
function ChoiceCard({ type, name, value, checked, onChange, icon, title, description, layout = "tile" }) {
  const id = `${name}-${value}`;

  return (
    <div className={`choice-card choice-card--${layout}${checked ? " choice-card--selected" : ""}`}>
      <input
        className="choice-card__input"
        type={type}
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <label className="choice-card__label" htmlFor={id}>
        <ChoiceIcon name={icon} />
        <span className="choice-card__text">
          <span className="choice-card__title">{title}</span>
          {description && <span className="choice-card__description">{description}</span>}
        </span>
        <span className={`choice-card__mark choice-card__mark--${type}`} aria-hidden="true" />
      </label>
    </div>
  );
}

export default ChoiceCard;
