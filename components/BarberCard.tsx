'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Scissors } from 'lucide-react';
import type { BarberProfile } from '@/data/types';
import { ActionButton } from './ActionButton';

interface BarberCardProps {
  barber: BarberProfile;
  compact?: boolean;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function BarberCard({ barber, compact = false }: BarberCardProps) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
      className="group relative flex h-full flex-col justify-between border-b border-[#1A1512]/12 pb-8 will-change-transform"
    >
      {/* Animated Copper Rule on Hover */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
          className="pointer-events-none absolute right-0 -bottom-px left-0 h-px origin-left bg-[#B85D32]"
        />
      )}

      <div>
        {/* Portrait Folio Frame with Shutter Reveal & Hover Zoom */}
        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.7 }
          }
          whileInView={
            prefersReducedMotion
              ? undefined
              : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
          }
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#231B16]"
        >
          {!imgError ? (
            <motion.img
              src={barber.portraitUrl}
              alt={barber.portraitAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: hovered ? 1.045 : 1 }
              }
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="h-full w-full object-cover object-top will-change-transform"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#231B16] to-[#17120F] p-6 text-center text-[#C2B8AE]">
              <Scissors aria-hidden="true" className="h-6 w-6 text-[#D98258]" />
              <span className="max-w-xs text-xs leading-relaxed">
                {barber.portraitAlt}
              </span>
            </div>
          )}

          {/* Subtle Editorial Specialty Strip Reveal */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }
            }
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#17120F]/90 via-[#17120F]/55 to-transparent p-4 text-[#F5EFE6]"
          >
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#D98258]">
              {barber.specialties[0]}
            </p>
          </motion.div>
        </motion.div>

        <div className="mt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#1A1512]">
              {barber.name}
            </h3>
            <span className="font-mono text-xs tabular-nums text-[#62564E]">
              {barber.experienceYears} yrs
            </span>
          </div>
          <p className="mt-1 text-sm font-medium text-[#9E4B24]">{barber.role}</p>

          <p className="mt-2.5 text-xs text-[#62564E]">
            {barber.specialties.join(' · ')}
          </p>

          {!compact && (
            <p className="mt-3 text-sm leading-relaxed text-[#62564E]">{barber.bio}</p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <ActionButton
          href={`/book?barber=${barber.slug}`}
          variant="outline-dark"
          size="sm"
          withArrow
        >
          Book with {barber.firstName}
        </ActionButton>
      </div>
    </motion.article>
  );
}
