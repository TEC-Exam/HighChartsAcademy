import "./FilterSelect.css";

/*
 * FilterSelect – matches "Filter Selector" in Figma (Default / Selected).
 * Uses a native <select> so it works with keyboard and screen readers out of the box.
 * options: [{ value: "Beginner", label: "Beginner" }, ...]
 */
function FilterSelect({ id, label, value, options, onChange }) {
  const isSelected = value !== "";

  return (
    <div className={`filter-select${isSelected ? " filter-select--selected" : ""}`}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <select
        id={id}
        className="filter-select__control"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg className="filter-select__chevron" viewBox="0 0 16 16" aria-hidden="true">
        <polyline points="4,6 8,10 12,6" />
      </svg>
    </div>
  );
}

export default FilterSelect;
