import "./LevelTag.css";

function LevelTag({ level }) {
  const modifier = level.toLowerCase();

  return <span className={`level-tag level-tag--${modifier}`}>{level}</span>;
}

export default LevelTag;
