'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fades and lifts a block into view once.
 *
 * Content that is already inside the first viewport (or rendered before React
 * has hydrated) is animated with CSS only, so it is never left invisible on a
 * slow connection. Content below the fold is armed after hydration and reveals
 * when it scrolls into view.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'p' | 'h2' | 'h3' | 'span';
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);

  useLayoutEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, [reduce]);

  const Tag = motion[as];

  if (!armed) {
    const cls = [className, reduce ? '' : 'reveal-css'].filter(Boolean).join(' ');
    const style: CSSProperties | undefined = reduce ? undefined : { animationDelay: `${delay}s` };
    return (
      <Tag ref={ref as any} className={cls} style={style}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref as any}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

const line: Variants = {
  hidden: { y: '110%' },
  show: (i: number) => ({ y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.08 * i } }),
};

/**
 * Masks each line and slides it up out of the mask: a text reveal without
 * layout shift. Above the fold it runs on CSS alone; with `inView` it waits
 * for the block to scroll into view.
 */
export function MaskedLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  inView = false,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [armed, setArmed] = useState(false);

  useLayoutEffect(() => {
    if (reduce || !inView) return;
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, [reduce, inView]);

  if (!armed) {
    return (
      <span ref={ref} className={className}>
        <span className="sr-only">{lines.join(' ')}</span>
        {lines.map((text, i) => (
          <span key={i} className="block overflow-hidden" aria-hidden="true">
            <span
              className={`block ${reduce ? '' : 'mask-line-css'} ${lineClassName ?? ''}`}
              style={reduce ? undefined : { animationDelay: `${delay + 0.08 * i}s` }}
            >
              {text}
            </span>
          </span>
        ))}
      </span>
    );
  }

  return (
    <motion.span
      ref={ref}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ delayChildren: delay }}
    >
      <span className="sr-only">{lines.join(' ')}</span>
      {lines.map((text, i) => (
        <span key={i} className="block overflow-hidden" aria-hidden="true">
          <motion.span className={`block ${lineClassName ?? ''}`} variants={line} custom={i}>
            {text}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
