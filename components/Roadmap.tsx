import { Section } from '@/components/Section';
import { Reveal } from '@/components/Reveal';

const PHASES = [
  {
    q: 'Q1',
    year: '2026',
    name: 'Foundation',
    status: 'In progress',
    live: true,
    items: ['Core workout tracking', 'Exercise library', 'User profiles'],
  },
  {
    q: 'Q2',
    year: '2026',
    name: 'Enhanced',
    status: 'Planned',
    live: false,
    items: ['Custom plan builder', 'Progress photos and measurements', 'Nutrition tracking', 'Friends'],
  },
  {
    q: 'Q3',
    year: '2026',
    name: 'AI',
    status: 'Planned',
    live: false,
    items: ['AI recommendations', 'Form analysis via camera', 'Smart rest timer', 'Wearable integrations'],
  },
  {
    q: 'Q4',
    year: '2026',
    name: 'Community',
    status: 'Planned',
    live: false,
    items: ['Challenges', 'Leaderboards', 'Public App Store and Play Store launch', 'Premium coaching'],
  },
];

export function Roadmap() {
  return (
    <Section id="roadmap" n="03" label="Roadmap">
      <Reveal>
        <h2 id="roadmap-title" className="display max-w-[16ch] text-balance text-[clamp(2.6rem,6vw,6rem)]">
          Where 2026 goes.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-dust">
          Dates are targets, not promises. Beta users see each phase first and tell us what to change.
        </p>
      </Reveal>

      <ol className="relative mt-14 pl-7 md:pl-10">
        {/* The rail: a single hairline the phase markers sit on. */}
        <span className="absolute bottom-0 left-0 top-0 w-px bg-bone/15" aria-hidden="true" />
        {PHASES.map((p, i) => (
          <Reveal
            as="li"
            key={p.q}
            delay={0.05 * i}
            className="hairline-t relative grid grid-cols-12 gap-x-6 py-10 md:py-12 lg:gap-x-10"
          >
            <span
              className={`absolute left-[calc(-1.75rem-5px)] top-[2.9rem] h-[11px] w-[11px] md:left-[calc(-2.5rem-5px)] md:top-[3.4rem] ${
                p.live ? 'bg-ember' : 'border border-bone/40 bg-ink'
              }`}
              aria-hidden="true"
            />
            <div className="col-span-12 flex items-start gap-5 md:col-span-4">
              <span
                className={`font-display text-[clamp(4rem,9vw,7.5rem)] leading-[0.8] ${p.live ? 'text-ember' : 'text-bone'}`}
              >
                {p.q}
              </span>
              <div className="pt-1">
                <p className="eyebrow">{p.year}</p>
                <p className={`eyebrow mt-1 ${p.live ? 'text-ember' : ''}`}>{p.status}</p>
              </div>
            </div>
            <div className="col-span-12 mt-6 md:col-span-8 md:mt-0">
              <h3 className="font-display text-4xl uppercase leading-none md:text-5xl">{p.name}</h3>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2 text-[15px] text-dust sm:grid-cols-2">
                {p.items.map((it) => (
                  <li key={it} className="flex items-baseline gap-3">
                    <span className={`mt-[2px] h-1.5 w-1.5 shrink-0 ${p.live ? 'bg-ember' : 'bg-bone/30'}`} aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
