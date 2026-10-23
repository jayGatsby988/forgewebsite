'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Logo } from '@/components/Logo';

const LINKS = [
  { id: 'product', label: 'Product', n: '01' },
  { id: 'features', label: 'Features', n: '02' },
  { id: 'roadmap', label: 'Roadmap', n: '03' },
  { id: 'team', label: 'Team', n: '04' },
] as const;

export function Nav() {
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  // Highlight the section occupying the middle band of the viewport.
  useEffect(() => {
    const ids = [...LINKS.map((l) => l.id), 'waitlist'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 200) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Escape closes the menu; the body stops scrolling while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-ink/90 backdrop-blur-sm hairline-b' : 'bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-ember focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-bone" aria-label="Forge home">
          <Logo className="h-5 w-5 text-ember" />
          <span className="font-display text-[22px] leading-none tracking-wide">FORGE</span>
          <span className="eyebrow ml-2 hidden sm:inline">Beta</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`group flex items-baseline gap-1.5 text-sm transition-colors ${
                  active === l.id ? 'text-bone' : 'text-dust hover:text-bone'
                }`}
              >
                <span className={`font-mono text-[10px] ${active === l.id ? 'text-ember' : 'text-dust/60'}`}>{l.n}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#waitlist"
            className="hidden h-9 items-center bg-bone px-4 text-sm font-medium text-ink transition-colors hover:bg-ember md:inline-flex"
          >
            Join the beta
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative flex h-10 w-10 items-center justify-center text-bone md:hidden"
          >
            <span
              className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[3px]'}`}
            />
            <span
              className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[3px]'}`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col bg-ink px-5 pb-8 pt-6 md:hidden"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="flex flex-col">
              {LINKS.map((l, i) => (
                <li key={l.id} className="hairline-b">
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5"
                  >
                    <span className="font-display text-5xl uppercase leading-none">{l.label}</span>
                    <span className="font-mono text-xs text-dust">{l.n}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#waitlist"
              onClick={() => setOpen(false)}
              className="mt-auto flex h-14 items-center justify-center bg-ember text-base font-medium text-ink"
            >
              Join the beta
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
