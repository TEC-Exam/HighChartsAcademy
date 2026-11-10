import "./SortSelect.css";

/* SortSelect – matches "Sort Selector" in Figma ("Sort: Recommended ˅"). Uses a native <select>. */
function SortSelect({ id, value, options, onChange }) {
  return (
    <div className="sort-select">
      <label htmlFor={id} className="sort-select__label">
        Sort:
      </label>
      <select
        id={id}
        className="sort-select__control"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg className="sort-select__chevron" viewBox="0 0 16 16" aria-hidden="true">
        <polyline points="4,6 8,10 12,6" />
      </svg>
    </div>
  );
}

export default SortSelect;
