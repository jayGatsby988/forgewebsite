import { Reveal } from '@/components/Reveal';
import { WaitlistForm } from '@/components/WaitlistForm';

export function Waitlist() {
  return (
    <section id="waitlist" className="hairline-t scroll-mt-16" aria-labelledby="waitlist-title">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-8 md:py-36">
        <div className="eyebrow flex items-center gap-3">
          <span className="text-ember">05</span>
          <span className="h-px w-6 bg-bone/20" />
          <span>Waitlist</span>
        </div>
        <Reveal>
          <h2 id="waitlist-title" className="display mt-8 text-[clamp(3.5rem,13vw,13rem)]">
            Join the beta
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-10">
          <Reveal className="col-span-12 lg:col-span-8" delay={0.1}>
            <WaitlistForm />
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-4" delay={0.2}>
            <p className="eyebrow">Have an idea?</p>
            <p className="mt-3 text-[15px] leading-relaxed text-dust">
              The roadmap is shaped by beta users. Tell us what would make Forge worth opening every day.
            </p>
            <a
              href="mailto:hello@forge-fitness.org?subject=Feature%20request"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-bone underline decoration-bone/30 underline-offset-4 transition-colors hover:decoration-ember"
            >
              Submit a feature request
              <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
