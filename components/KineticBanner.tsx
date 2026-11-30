'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export function KineticBanner({
  text,
  tone = 'light',
}: {
  text: string;
  tone?: 'light' | 'dark';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['4%', '-18%']
  );

  const bgClass =
    tone === 'dark'
      ? 'bg-[#17120F] text-[#F5EFE6]/75 border-y border-[#F5EFE6]/12'
      : 'bg-[#F7F3EC] text-[#9E4B24]/20 border-y border-[#1A1512]/10';

  return (
    <div ref={ref} aria-hidden="true" className={`overflow-hidden py-5 select-none ${bgClass}`}>
      <motion.div style={{ x }} className="flex w-max items-center gap-10 will-change-transform">
        {Array.from({ length: 4 }).map((_, idx) => (
          <span
            key={idx}
            style={{ color: tone === 'dark' ? 'rgba(245, 239, 230, 0.75)' : 'rgba(158, 75, 36, 0.2)' }}
            className="font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-semibold tracking-[-0.03em] whitespace-nowrap uppercase"
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
