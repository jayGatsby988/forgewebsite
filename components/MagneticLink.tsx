'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/** Primary CTA. On pointer devices it leans a few pixels toward the cursor. */
export function MagneticLink({ href, children }: { href: string; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 250, damping: 20, mass: 0.4 });
  const ySpring = useSpring(my, { stiffness: 250, damping: 20, mass: 0.4 });

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x, y: ySpring }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="inline-flex h-12 items-center bg-ember px-6 text-sm font-semibold text-ink transition-colors hover:bg-bone"
    >
      {children}
    </motion.a>
  );
}
