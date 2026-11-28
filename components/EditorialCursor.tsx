'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export function EditorialCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointerHover, setIsPointerHover] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const x = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labeledEl = target.closest('[data-cursor-label]') as HTMLElement | null;
      if (labeledEl) {
        setCursorLabel(labeledEl.getAttribute('data-cursor-label'));
        setIsPointerHover(true);
        return;
      }

      const interactiveEl = target.closest('a, button, [role="button"]');
      setCursorLabel(null);
      setIsPointerHover(Boolean(interactiveEl));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <motion.div
        animate={{
          width: hasLabel ? 76 : isPointerHover ? 36 : 12,
          height: hasLabel ? 76 : isPointerHover ? 36 : 12,
          backgroundColor: hasLabel
            ? 'rgba(184, 93, 50, 0.94)'
            : isPointerHover
              ? 'rgba(184, 93, 50, 0.16)'
              : 'rgba(184, 93, 50, 0.85)',
          borderColor: hasLabel
            ? 'rgba(245, 239, 230, 0.35)'
            : 'rgba(184, 93, 50, 0.7)',
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {hasLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#F5EFE6]"
          >
            {cursorLabel}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
