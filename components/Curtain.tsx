'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

/** A single 600ms curtain lift on first paint. No progress bar, no fake loading. */
export function Curtain() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), 700);
    return () => window.clearTimeout(t);
  }, []);

  if (reduce || done) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] bg-ink"
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
    />
  );
}
