'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MaskedLines, Reveal } from '@/components/Reveal';
import { PhoneMockup } from '@/components/PhoneMockup';
import { MagneticLink } from '@/components/MagneticLink';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-16" aria-labelledby="hero-title">
      {/* Meta row */}
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 pt-8 md:px-8">
        <Reveal className="eyebrow">Beta · 2026</Reveal>
        <Reveal className="eyebrow hidden sm:block" delay={0.05}>
          iOS + Android
        </Reveal>
        <Reveal className="eyebrow" delay={0.1}>
          AI fitness coach
        </Reveal>
      </div>

      {/* Wordmark */}
      <motion.h1
        id="hero-title"
        style={{ y, opacity }}
        className="display wordmark mt-4 select-none px-3 text-center md:mt-2"
      >
        <MaskedLines lines={['FORGE']} lineClassName="pb-[0.04em]" delay={0.2} />
      </motion.h1>

      {/* Statement + phone */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-x-6 px-5 pb-16 pt-6 md:px-8 md:pb-24 md:pt-2 lg:gap-x-10">
        <div className="col-span-12 flex flex-col justify-end lg:col-span-7 lg:pb-16">
          <Reveal delay={0.5}>
            <p className="max-w-[26ch] text-balance font-display text-[clamp(2.4rem,5.4vw,5.2rem)] uppercase leading-[0.92]">
              A coach that remembers <span className="text-ember">every rep</span> and plans the next one.
            </p>
          </Reveal>
          <Reveal delay={0.6}>
            <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-dust md:text-lg">
              Forge logs your sets, adapts your plan to how you actually trained, and keeps nutrition, supplements and
              progress in one place. Built by four people who lift. In private beta now.
            </p>
          </Reveal>
          <Reveal delay={0.7} className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticLink href="#waitlist">Join the beta</MagneticLink>
            <a
              href="#product"
              className="inline-flex h-12 items-center border border-bone/20 px-6 text-sm font-medium text-bone transition-colors hover:border-bone"
            >
              See the product
            </a>
          </Reveal>
          <Reveal delay={0.8} className="mt-10 grid max-w-md grid-cols-2 gap-6 hairline-t pt-6">
            <Figure n="200+" label="Beta users" />
            <Figure n="1,000+" label="Workouts logged" />
          </Reveal>
        </div>

        <div className="col-span-12 mt-14 lg:col-span-5 lg:mt-0">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Figure({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <p className="font-display text-5xl leading-none tabular-nums">{n}</p>
      <p className="eyebrow mt-2">{label}</p>
    </div>
  );
}
