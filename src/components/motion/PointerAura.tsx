'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function PointerAura() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.45 });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !finePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX - 180);
      rawY.set(e.clientY - 180);
      setVisible(true);
    };

    const onLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        opacity: visible ? 1 : 0,
        background:
          'radial-gradient(circle, var(--pointer-aura) 0%, transparent 66%)',
      }}
      className="pointer-events-none fixed left-0 top-0 z-30 h-[360px] w-[360px] rounded-full transition-opacity duration-500"
    />
  );
}
