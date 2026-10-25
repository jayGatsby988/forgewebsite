import { Section } from '@/components/Section';
import { Reveal } from '@/components/Reveal';

const TEAM = [
  { name: 'Darshan Rengarajan', role: 'Co-Founder & CEO', mono: 'DR' },
  { name: 'Pravanram Vijayabarath', role: 'Co-Founder, Marketing & Outreach', mono: 'PV' },
  { name: 'Syed Rizvi', role: 'Co-Founder & UI/UX Designer', mono: 'SR' },
  { name: 'Josh Pham', role: 'Co-Founder & Full-Stack Developer', mono: 'JP' },
  { name: 'Trishank Methukula', role: 'Co-Founder & Engineer', mono: 'TM' },
  { name: 'Aavi Singh', role: 'Co-Founder', mono: 'AS' },
];

export function Team() {
  return (
    <Section id="team" n="04" label="Team">
      <Reveal>
        <h2 id="team-title" className="display max-w-[16ch] text-balance text-[clamp(2.6rem,6vw,6rem)]">
          Six co-founders. One gym.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-dust">
          We built Forge because the apps we used did not keep up with how we train. We are the first beta users.
        </p>
      </Reveal>

      <ul className="mt-14 hairline-t" aria-label="Team members">
        {TEAM.map((m, i) => (
          <Reveal as="li" key={m.name} delay={0.04 * i} className="group hairline-b">
            <div className="grid grid-cols-12 items-center gap-x-4 py-6 transition-colors group-hover:bg-ink-2 md:py-7">
              <span className="col-span-2 font-mono text-[11px] text-dust md:col-span-1">0{i + 1}</span>
              <span className="col-span-10 flex items-center gap-4 md:col-span-6">
                <span
                  className="hidden h-12 w-12 shrink-0 items-center justify-center border border-bone/15 font-display text-lg tracking-wide text-dust transition-colors group-hover:border-ember group-hover:bg-ember group-hover:text-ink sm:flex"
                  aria-hidden="true"
                >
                  {m.mono}
                </span>
                <span className="font-display text-3xl uppercase leading-none md:text-4xl">{m.name}</span>
              </span>
              <span className="col-span-10 col-start-3 mt-2 text-sm text-dust transition-colors group-hover:text-bone md:col-span-5 md:col-start-auto md:mt-0 md:text-right">
                {m.role}
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
