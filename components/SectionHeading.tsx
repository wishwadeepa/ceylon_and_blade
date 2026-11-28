'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SplitTextReveal } from './MotionPrimitives';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function SectionHeading({
  kicker,
  title,
  description,
  tone = 'light',
  align = 'left',
  as: Tag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const isDark = tone === 'dark';
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`max-w-2xl ${alignClasses} ${className}`}>
      {kicker && (
        <div
          className={`mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.16em] uppercase ${
            align === 'center' ? 'justify-center' : ''
          } ${isDark ? 'text-[#D98258]' : 'text-[#9E4B24]'}`}
        >
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className={`inline-block h-px w-6 origin-left ${
              isDark ? 'bg-[#D98258]' : 'bg-[#B85D32]'
            }`}
          />
          <span>{kicker}</span>
        </div>
      )}

      <SplitTextReveal
        as={Tag}
        lines={[title]}
        className={`font-semibold tracking-[-0.025em] leading-[1.1] ${
          Tag === 'h1'
            ? 'text-[clamp(2.15rem,4.2vw,3.75rem)]'
            : 'text-[clamp(1.75rem,3vw,2.65rem)]'
        } ${isDark ? 'text-[#F5EFE6]' : 'text-[#1A1512]'}`}
      />

      {description && (
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE_EDITORIAL }}
          className={`mt-4 text-[15px] sm:text-base leading-[1.65] max-w-[62ch] ${
            align === 'center' ? 'mx-auto' : ''
          } ${isDark ? 'text-[#C2B8AE]' : 'text-[#62564E]'}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
