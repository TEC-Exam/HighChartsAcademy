import chevronIcon from "../assets/icons/chevron-down-small.svg";
import "./FilterSelect.css";

// Dropdown used for the topic, level and duration filters
function FilterSelect({ id, label, value, options, onChange }) {
  return (
    <div className={value ? "filter-select selected" : "filter-select"}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <img src={chevronIcon} alt="" className="select-chevron" />
    </div>
  );
}

export default FilterSelect;