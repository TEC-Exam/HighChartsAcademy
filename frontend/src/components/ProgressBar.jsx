import "./ProgressBar.css";

/*
 * ProgressBar – shows how much of a course is completed.
 * role="progressbar" with aria-valuenow lets screen readers read the percentage.
 */
function ProgressBar({ value, max, label }) {
  const percent = max > 0 ? Math.round((value / max) * 100) : 0;

  return (
    <div className="progress">
      <div className="progress__labels">
        <span>{label}</span>
        <span className="progress__percent">{percent}%</span>
      </div>
      <div
        className="progress__track"
        role="progressbar"
        aria-label="Course progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
