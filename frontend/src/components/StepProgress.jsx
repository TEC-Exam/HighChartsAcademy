import "./StepProgress.css";

const STEPS = ["Account", "Your role", "Interests"];

/* StepProgress – "✓ Account ✓ Your role 03 Interests" from the Get started frames. */
function StepProgress({ current }) {
  return (
    <ol className="step-progress" aria-label={`Step ${current} of ${STEPS.length}`}>
      {STEPS.map((label, index) => {
        const number = index + 1;
        const done = number <= current;
        return (
          <li
            key={label}
            className={`step-progress__item${done ? " step-progress__item--done" : ""}`}
            aria-current={number === current ? "step" : undefined}
          >
            <span aria-hidden="true">{done ? "✓" : String(number).padStart(2, "0")}</span> {label}
          </li>
        );
      })}
    </ol>
  );
}

export default StepProgress;
