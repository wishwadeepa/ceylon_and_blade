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

      {Tag === 'h1' ? (
        <>
          <h1
            className={`font-semibold text-[clamp(2.6rem,5.2vw,4.35rem)] tracking-[-0.03em] leading-[1.04] ${
              isDark ? 'text-[#F5EFE6]' : 'text-[#1A1512]'
            }`}
          >
            {title}
          </h1>
          {description && (
            <p
              className={`mt-4 text-base sm:text-[17px] leading-[1.6] max-w-[58ch] ${
                align === 'center' ? 'mx-auto' : ''
              } ${isDark ? 'text-[#C2B8AE]' : 'text-[#62564E]'}`}
            >
              {description}
            </p>
          )}
        </>
      ) : (
        <>
          <SplitTextReveal
            as={Tag}
            lines={[title]}
            className={`font-semibold text-[clamp(1.75rem,3vw,2.65rem)] tracking-[-0.025em] leading-[1.1] ${
              isDark ? 'text-[#F5EFE6]' : 'text-[#1A1512]'
            }`}
          />

          {description && (
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
              className={`mt-4 text-[15px] sm:text-base leading-[1.65] max-w-[62ch] ${
                align === 'center' ? 'mx-auto' : ''
              } ${isDark ? 'text-[#C2B8AE]' : 'text-[#62564E]'}`}
            >
              {description}
            </motion.p>
          )}
        </>
      )}
    </div>
  );
}
