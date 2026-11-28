'use client';

import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { salonConfig } from '@/data/siteConfig';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function FooterWordmarkReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.05 });
  const prefersReducedMotion = useReducedMotion();
  const letters = salonConfig.brandName.split('');

  return (
    <div
      ref={containerRef}
      className="mt-12 overflow-hidden border-t border-[#F5EFE6]/12 pt-8 pb-3"
    >
      <div
        aria-hidden="true"
        className="flex flex-wrap items-baseline justify-center overflow-hidden select-none"
      >
        {letters.map((char, idx) => {
          const isSpace = char === ' ';
          if (isSpace) {
            return <span key={`space-${idx}`} className="w-[2vw] min-w-[10px]" />;
          }

          return (
            <span
              key={`${char}-${idx}`}
              className="inline-block overflow-hidden pb-1"
            >
              <motion.span
                initial={prefersReducedMotion ? false : { y: '115%', opacity: 0 }}
                animate={
                  prefersReducedMotion || isInView
                    ? { y: '0%', opacity: 1 }
                    : { y: '115%', opacity: 0 }
                }
                transition={{
                  duration: 0.65,
                  delay: prefersReducedMotion ? 0 : idx * 0.025,
                  ease: EASE_EDITORIAL,
                }}
                className="font-display inline-block text-[clamp(2.2rem,8.2vw,7.5rem)] leading-[0.88] font-bold tracking-[-0.04em] text-[#F5EFE6] uppercase will-change-transform"
              >
                {char}
              </motion.span>
            </span>
          );
        })}
      </div>

      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={
          prefersReducedMotion || isInView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 14 }
        }
        transition={{
          duration: 0.55,
          delay: prefersReducedMotion ? 0 : 0.25,
          ease: EASE_EDITORIAL,
        }}
        className="mt-4 text-center text-xs font-medium tracking-[0.28em] uppercase text-[#C2B8AE]"
      >
        Colombo · Barbershop
      </motion.p>
    </div>
  );
}
