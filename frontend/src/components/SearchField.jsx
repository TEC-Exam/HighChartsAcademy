import "./SearchField.css";

/*
 * SearchField – matches "Search Field" in Figma (Empty / Focused / Filled).
 * The input is controlled: the parent owns the value and gets every change.
 */
function SearchField({ value, onChange, label = "Search courses" }) {
  return (
    <div className="search-field">
      <label htmlFor="course-search" className="visually-hidden">
        {label}
      </label>

      <svg className="search-field__icon" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="9" cy="9" r="6" />
        <line x1="13.5" y1="13.5" x2="17" y2="17" />
      </svg>

      <input
        id="course-search"
        className="search-field__input"
        type="search"
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />

      {value && (
        <button
          type="button"
          className="search-field__clear"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <line x1="5" y1="5" x2="15" y2="15" />
            <line x1="15" y1="5" x2="5" y2="15" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default SearchField;
