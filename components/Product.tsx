import { Section } from '@/components/Section';
import { Reveal } from '@/components/Reveal';

const STEPS = [
  {
    k: 'Log',
    body: 'Open the session, tap through sets. Weight, reps and rest are recorded as you go; the last session is one glance away.',
  },
  {
    k: 'Adapt',
    body: 'The plan changes based on what you actually did: missed reps pull load back, clean sessions push it forward.',
  },
  {
    k: 'Fuel',
    body: 'Calories and macros sit beside your training, and supplement reminders fire when you set them to.',
  },
  {
    k: 'Ask',
    body: 'The coach reads your history, so a question like "why was today heavy?" gets an answer about your week, not a generic one.',
  },
];

export function Product() {
  return (
    <Section id="product" n="01" label="Product">
      <Reveal>
        <h2 id="product-title" className="display max-w-[16ch] text-balance text-[clamp(2.6rem,6vw,6rem)]">
          One app for the whole training week.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-dust">
          Most fitness apps are a notebook with charts. Forge is built so that logging, planning, nutrition and
          coaching feed each other. The data you enter in the gym is the data the coach reasons about.
        </p>
      </Reveal>

      <ol className="mt-16 grid grid-cols-1 gap-px bg-bone/10 sm:grid-cols-2">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.k} delay={0.05 * i} className="bg-ink p-6 md:p-8">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-4xl uppercase">{s.k}</span>
              <span className="font-mono text-[11px] text-dust">0{i + 1}</span>
            </div>
            <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-dust">{s.body}</p>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-16 grid grid-cols-2 gap-6 hairline-t pt-8 md:grid-cols-4">
        <Num n="200+" l="Beta users" />
        <Num n="1,000+" l="Workouts logged" />
        <Num n="2" l="Platforms, iOS + Android" />
        <Num n="4" l="Co-founders" />
      </Reveal>
    </Section>
  );
}

function Num({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <p className="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-none tabular-nums">{n}</p>
      <p className="eyebrow mt-2">{l}</p>
    </div>
  );
}
