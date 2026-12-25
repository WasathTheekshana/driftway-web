/** The app icon's route: where you left, how far you are, where you're going. */
export function RouteMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="150 130 740 740" fill="none" aria-hidden="true">
      <path d="M238 786Q250 250 786 238" stroke="#8EA6BE" strokeWidth="44" strokeLinecap="round" strokeDasharray="2 66" />
      <path d="M238 786Q245 470 435 336" stroke="#F0B44E" strokeWidth="84" strokeLinecap="round" />
      <circle cx="238" cy="786" r="80" fill="#E6E0B5" />
      <circle cx="786" cy="238" r="72" stroke="#E6E0B5" strokeWidth="52" />
      <circle cx="435" cy="335" r="112" fill="#F0B44E" />
      <circle cx="435" cy="335" r="42" fill="#0E1220" />
    </svg>
  );
}
