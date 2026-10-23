import { Section } from '@/components/Section';
import { Reveal } from '@/components/Reveal';

const tile = 'relative flex flex-col bg-ink p-6 md:p-7';

export function Features() {
  return (
    <Section id="features" n="02" label="Features">
      <Reveal>
        <h2 id="features-title" className="display max-w-[16ch] text-balance text-[clamp(2.6rem,6vw,6rem)]">
          Everything in the gym bag. Nothing extra.
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-px bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Workout logging: 2x2 */}
        <Reveal className={`${tile} sm:col-span-2 lg:row-span-2`}>
          <Head n="A" k="Workout logging" />
          <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-dust">
            Sets, reps, load and rest, in the fewest taps we could manage. Previous sessions sit alongside so you know
            what to beat.
          </p>
          <ul className="mt-8 flex flex-col text-sm" aria-label="Example logged exercises">
            {[
              ['Bench press', '82.5 kg', '4 × 6'],
              ['Pendlay row', '70 kg', '4 × 8'],
              ['Incline DB press', '30 kg', '3 × 10'],
              ['Face pull', '25 kg', '3 × 15'],
            ].map(([name, kg, scheme], i) => (
              <li key={name} className="grid grid-cols-[1fr_auto_auto] items-baseline gap-6 border-t border-bone/10 py-3">
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-dust">0{i + 1}</span>
                  {name}
                </span>
                <span className="tabular-nums text-dust">{kg}</span>
                <span className="font-mono text-xs tabular-nums">{scheme}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Adaptive plans: 1x1 */}
        <Reveal className={tile} delay={0.05}>
          <Head n="B" k="Adaptive plans" />
          <p className="mt-3 text-[15px] leading-relaxed text-dust">
            Next week is written from this week. Load, volume and exercise order move with your results.
          </p>
          <div className="mt-auto grid grid-cols-6 gap-1 pt-8" aria-hidden="true">
            {[40, 55, 50, 70, 65, 85].map((h, i) => (
              <div key={i} className="flex h-16 items-end">
                <div className={`w-full ${i === 5 ? 'bg-ember' : 'bg-bone/25'}`} style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
          <p className="eyebrow mt-2">Weekly load, projected</p>
        </Reveal>

        {/* AI coach: 1x1 */}
        <Reveal className={tile} delay={0.1}>
          <Head n="C" k="AI chat coach" />
          <div className="mt-5 flex flex-col gap-2 text-[13px] leading-snug">
            <p className="max-w-[85%] self-end bg-bone/10 px-3 py-2">Why was squat so heavy today?</p>
            <p className="max-w-[90%] border border-bone/15 px-3 py-2 text-bone/85">
              You slept 5h and ate 1,700 kcal yesterday, 600 under target. Volume was up 12% this week. Treat today as a
              signal, not a setback.
            </p>
          </div>
        </Reveal>

        {/* Progress analytics: 2x1 */}
        <Reveal className={`${tile} sm:col-span-2`} delay={0.15}>
          <Head n="D" k="Progress analytics" />
          <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-dust">
            Estimated 1RM, volume per muscle group, and streaks, drawn from what you logged, not what you planned.
          </p>
          <svg viewBox="0 0 400 90" className="mt-6 h-24 w-full" role="img" aria-label="Estimated one-rep max trending up over twelve weeks">
            <g stroke="rgba(242,239,232,0.1)" strokeWidth="1">
              <line x1="0" y1="22" x2="400" y2="22" />
              <line x1="0" y1="45" x2="400" y2="45" />
              <line x1="0" y1="68" x2="400" y2="68" />
            </g>
            <polyline
              fill="none"
              stroke="#FF4D1C"
              strokeWidth="2"
              points="0,78 36,72 72,74 108,64 144,60 180,62 216,50 252,46 288,48 324,36 360,30 400,22"
            />
            <circle cx="400" cy="22" r="3.5" fill="#FF4D1C" />
          </svg>
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-dust">
            <span>Wk 1 · 102 kg</span>
            <span className="text-bone">Wk 12 · 118 kg</span>
          </div>
        </Reveal>

        {/* Nutrition: 1x1, 2 wide on large screens so the last row fills */}
        <Reveal className={`${tile} lg:col-span-2`} delay={0.2}>
          <Head n="E" k="Nutrition" />
          <p className="mt-3 text-[15px] leading-relaxed text-dust">Calories and macros, logged in seconds, read next to your training.</p>
          <dl className="mt-auto flex flex-col gap-3 pt-8">
            {[
              ['Calories', '2,140 / 2,600', 82],
              ['Protein', '164 / 180 g', 91],
              ['Carbs', '210 / 300 g', 70],
            ].map(([k, v, p]) => (
              <div key={k as string}>
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-dust">
                  <dt>{k}</dt>
                  <dd className="tabular-nums">{v}</dd>
                </div>
                <div className="mt-1 h-1 bg-bone/10">
                  <div className="h-full bg-bone/70" style={{ width: `${p}%` }} />
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Supplements: 1x1, 2 wide on large screens */}
        <Reveal className={`${tile} lg:col-span-2`} delay={0.25}>
          <Head n="F" k="Supplements" />
          <p className="mt-3 text-[15px] leading-relaxed text-dust">Track what you take and when. Reminders fire on your schedule.</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-8 font-mono text-[11px]">
            {[
              ['Creatine 5 g', '08:00', true],
              ['Vitamin D', '08:00', true],
              ['Omega-3', '13:00', false],
              ['Magnesium', '22:00', false],
            ].map(([n, t, done]) => (
              <li
                key={n as string}
                className={`flex items-center gap-2 border px-2.5 py-1.5 ${
                  done ? 'border-bone/15 text-dust line-through' : 'border-bone/30 text-bone'
                }`}
              >
                <span className={`h-1.5 w-1.5 ${done ? 'bg-dust' : 'bg-ember'}`} />
                {n} · {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

function Head({ n, k }: { n: string; k: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <h3 className="font-display text-[28px] uppercase leading-none">{k}</h3>
      <span className="font-mono text-[11px] text-ember">{n}</span>
    </div>
  );
}
