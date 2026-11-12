/* Simple line icons for the Get started cards (decorative, so aria-hidden). */
const PATHS = {
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13 5l-2 14",
  pen: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z",
  users: "M16 20v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 10a4 4 0 100-8 4 4 0 000 8M22 20v-2a4 4 0 00-3-3.9M16 2.1a4 4 0 010 7.8",
  cap: "M22 9L12 4 2 9l10 5 10-5zM6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5",
  scatter: "M3 3v18h18M8 15h.01M12 11h.01M16 13h.01M18 7h.01M10 7h.01",
  compass: "M12 22a10 10 0 100-20 10 10 0 000 20zM16 8l-2 6-6 2 2-6z",
  bars: "M3 3v18h18M8 17V11M13 17V7M18 17v-4",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  pulse: "M22 12h-4l-3 8-6-16-3 8H2",
  access: "M12 6a2 2 0 100-4 2 2 0 000 4M5 8l7 1 7-1M12 9v5l-3 7M12 14l3 7",
  palette: "M12 22a10 10 0 110-20c5.5 0 10 4 10 9 0 3-2.5 4-5 4h-2a2 2 0 00-1 3.7A1.6 1.6 0 0112 22zM7.5 11h.01M10 7h.01M15 7h.01M17.5 11h.01",
  trend: "M3 3v18h18M7 15l4-4 3 3 6-6",
};

function ChoiceIcon({ name }) {
  return (
    <svg className="choice-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

export default ChoiceIcon;
