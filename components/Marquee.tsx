const WORDS = [
  'Workout logging',
  'Adaptive plans',
  'Progress analytics',
  'Nutrition tracking',
  'Supplement reminders',
  'AI chat coach',
  'iOS + Android',
  'Private beta',
];

export function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="pause-on-hover hairline-t hairline-b overflow-hidden py-4" aria-label="What Forge does">
      <div className="animate-marquee flex w-max items-center whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center" aria-hidden={i >= WORDS.length}>
            <span className="font-display text-3xl uppercase tracking-wide text-bone/90 md:text-4xl">{w}</span>
            <span className="mx-6 h-2 w-2 bg-ember md:mx-8" />
          </span>
        ))}
      </div>
    </div>
  );
}
