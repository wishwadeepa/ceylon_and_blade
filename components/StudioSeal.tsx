'use client';

import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Scissors } from 'lucide-react';

export function StudioSeal({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollRotation = useTransform(scrollY, [0, 3000], [0, 360]);

  const textColor = tone === 'dark' ? '#F5EFE6' : '#1A1512';
  const ringBorder =
    tone === 'dark' ? 'border-[#F5EFE6]/20' : 'border-[#1A1512]/18';

  return (
    <div
      aria-hidden="true"
      className={`relative inline-flex h-24 w-24 items-center justify-center rounded-full border ${ringBorder} select-none ${className}`}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { rotate: scrollRotation }}
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 24, repeat: Infinity, ease: 'linear' }
        }
        className="absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <defs>
            <path
              id="ceylon-seal-path"
              d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
            />
          </defs>
          <text
            fill={textColor}
            fillOpacity="0.72"
            fontSize="7.4"
            fontWeight="600"
            letterSpacing="2.4"
          >
            <textPath href="#ceylon-seal-path" startOffset="0%">
              CEYLON &amp; BLADE · COLOMBO 07 ·
            </textPath>
          </text>
        </svg>
      </motion.div>

      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B85D32]/15 text-[#B85D32]">
        <Scissors className="h-4 w-4" />
      </div>
    </div>
  );
}
