/**
 * A CSS/SVG-only phone showing a Forge workout screen. No images.
 * The content is representative of the real app: a session with sets/reps and a progress ring.
 */
const SETS = [
  { n: 1, kg: 100, reps: 5, done: true },
  { n: 2, kg: 100, reps: 5, done: true },
  { n: 3, kg: 102.5, reps: 5, done: true },
  { n: 4, kg: 102.5, reps: 4, done: false },
];

export function PhoneMockup({ className = '' }: { className?: string }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const pct = 0.72;
  return (
    <figure className={`relative mx-auto w-[280px] sm:w-[300px] ${className}`} aria-label="Forge app, workout in progress">
      <div className="relative aspect-[9/19.2] rounded-[44px] border border-bone/15 bg-[#060607] p-[10px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[34px] bg-ink-2 text-bone">
          {/* Dynamic island */}
          <div className="absolute left-1/2 top-2.5 h-[26px] w-[90px] -translate-x-1/2 rounded-full bg-[#060607]" />

          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-4 font-mono text-[10px] text-dust">
            <span>9:41</span>
            <span>Forge · Beta</span>
          </div>

          {/* Header */}
          <div className="mt-6 px-5">
            <p className="eyebrow">Tue · Lower A · Week 6</p>
            <h3 className="font-display mt-1 text-[34px] leading-none">BACK SQUAT</h3>
          </div>

          {/* Ring + stats */}
          <div className="mt-5 flex items-center gap-4 px-5">
            <svg viewBox="0 0 80 80" className="h-[76px] w-[76px] shrink-0" aria-hidden="true">
              <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(242,239,232,0.1)" strokeWidth="5" />
              <circle
                cx="40"
                cy="40"
                r={r}
                fill="none"
                stroke="#FF4D1C"
                strokeWidth="5"
                strokeLinecap="butt"
                strokeDasharray={c}
                strokeDashoffset={c * (1 - pct)}
                transform="rotate(-90 40 40)"
              />
              <text x="40" y="44" textAnchor="middle" fill="#F2EFE8" fontSize="15" fontFamily="var(--font-display)">
                72%
              </text>
            </svg>
            <div className="grid flex-1 grid-cols-2 gap-x-3 gap-y-2">
              <Stat k="Volume" v="2,010 kg" />
              <Stat k="Rest" v="1:42" />
              <Stat k="e1RM" v="118 kg" accent />
              <Stat k="Sets" v="3 / 4" />
            </div>
          </div>

          {/* Set rows */}
          <ul className="mt-5 flex flex-col px-5" aria-label="Sets">
            <li className="grid grid-cols-[22px_1fr_1fr_24px] items-center pb-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-dust">
              <span>#</span>
              <span>kg</span>
              <span>reps</span>
              <span />
            </li>
            {SETS.map((s) => (
              <li
                key={s.n}
                className={`grid grid-cols-[22px_1fr_1fr_24px] items-center border-t border-bone/10 py-2.5 text-sm ${
                  s.done ? '' : 'text-bone'
                }`}
              >
                <span className="font-mono text-[10px] text-dust">{s.n}</span>
                <span className="tabular-nums">{s.kg}</span>
                <span className="tabular-nums">{s.reps}</span>
                <span className="flex justify-end">
                  {s.done ? (
                    <span className="flex h-4 w-4 items-center justify-center bg-ember">
                      <svg viewBox="0 0 10 8" className="h-2 w-2" aria-hidden="true">
                        <path d="M1 4l3 3 5-6" fill="none" stroke="#0B0B0C" strokeWidth="1.6" />
                      </svg>
                    </span>
                  ) : (
                    <span className="h-4 w-4 border border-bone/30" />
                  )}
                </span>
              </li>
            ))}
          </ul>

          {/* Coach note */}
          <div className="mx-5 mt-auto mb-5 border border-bone/10 p-3">
            <p className="eyebrow mb-1.5">Coach</p>
            <p className="text-[12px] leading-snug text-bone/85">
              Bar speed held on set 3. Add 2.5 kg next session; keep the last set at RPE 8.
            </p>
          </div>

          {/* Tab bar */}
          <div className="flex items-center justify-around border-t border-bone/10 px-6 pb-5 pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-dust">
            <span className="text-bone">Train</span>
            <span>Plan</span>
            <span>Fuel</span>
            <span>Coach</span>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        A workout screen in Forge showing four sets of back squat with weight and reps, a 72% session progress ring and a note from the AI coach.
      </figcaption>
    </figure>
  );
}

function Stat({ k, v, accent = false }: { k: string; v: string; accent?: boolean }) {
  return (
    <div>
      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-dust">{k}</p>
      <p className={`font-display text-[20px] leading-none ${accent ? 'text-ember' : ''}`}>{v}</p>
    </div>
  );
}
