'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '@/data/types';
import { formatLkr } from '@/data/siteConfig';

interface ServiceRowProps {
  service: ServiceItem;
  index: number;
  tone?: 'light' | 'dark';
  showCategory?: boolean;
  highlightOnHover?: boolean;
  scrollActive?: boolean;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ServiceRow({
  service,
  index,
  tone = 'light',
  showCategory = false,
  highlightOnHover = false,
  scrollActive = false,
}: ServiceRowProps) {
  const isDark = tone === 'dark';
  const indexLabel = String(index + 1).padStart(2, '0');
  const [hovered, setHovered] = useState(false);
  const isHighlighted = scrollActive || (highlightOnHover && hovered);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      data-cursor-label="Book"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHovered(false);
        }
      }}
      className={`group relative isolate border-b py-6 transition-colors duration-200 ${
        isDark ? 'border-[#F5EFE6]/14' : 'border-[#1A1512]/12'
      }`}
    >
      {isHighlighted && !prefersReducedMotion && (
        <motion.span
          layoutId="services-list-active-row"
          aria-hidden="true"
          transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
          className="pointer-events-none absolute inset-0 z-0 bg-[#17120F]"
        />
      )}
      {isHighlighted && prefersReducedMotion && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[#17120F]" />
      )}

      {/* Animated Copper Hairline Sweep */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
          className="pointer-events-none absolute right-0 -bottom-px left-0 z-20 h-px origin-left bg-[#B85D32]"
        />
      )}

      <div className="relative z-10 flex flex-col gap-4 px-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:px-6 lg:px-8">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: hovered ? 6 : 0 }
          }
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          className="flex items-start gap-4 sm:gap-6 will-change-transform"
        >
          <span
            aria-hidden="true"
            className={`mt-1 font-mono text-xs tabular-nums transition-colors duration-200 ${
              hovered
                ? 'text-[#B85D32]'
                : isDark
                  ? 'text-[#D98258]'
                  : 'text-[#9E4B24]'
            }`}
          >
            {indexLabel}
          </span>
          <div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3
                className={`font-display text-lg font-semibold tracking-[-0.015em] ${
                  isDark || isHighlighted ? 'text-[#F5EFE6]' : 'text-[#1A1512]'
                }`}
              >
                {service.name}
              </h3>
              {showCategory && (
                <span
                  className={`text-xs ${
                    isDark || isHighlighted ? 'text-[#C2B8AE]' : 'text-[#62564E]'
                  }`}
                >
                  · {service.category}
                </span>
              )}
            </div>
            <p
              className={`mt-3 max-w-[58ch] text-sm leading-relaxed ${
                isDark || isHighlighted ? 'text-[#C2B8AE]' : 'text-[#62564E]'
              }`}
            >
              {service.description}
            </p>
          </div>
        </motion.div>

        <div className="flex items-center justify-between gap-6 pl-8 sm:pl-0 sm:shrink-0">
          <div className="text-left sm:text-right">
            <p
              className={`font-mono text-sm font-medium tabular-nums whitespace-nowrap ${
                isDark || isHighlighted ? 'text-[#F5EFE6]' : 'text-[#1A1512]'
              }`}
            >
              {formatLkr(service.priceLkr)}
            </p>
            <p
              className={`mt-0.5 font-mono text-xs tabular-nums whitespace-nowrap ${
                isDark || isHighlighted ? 'text-[#C2B8AE]' : 'text-[#62564E]'
              }`}
            >
              {service.durationMinutes} min
            </p>
          </div>

          <Link
            href={`/book?service=${service.slug}`}
            aria-label={`Book ${service.name}`}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] ${
              isDark
                ? 'border-[#F5EFE6]/25 text-[#F5EFE6] group-hover:border-[#B85D32] group-hover:bg-[#B85D32]'
                : isHighlighted
                  ? 'border-[#B85D32] bg-[#B85D32] text-[#F5EFE6]'
                  : 'border-[#1A1512]/20 text-[#1A1512] group-hover:border-[#B85D32] group-hover:bg-[#B85D32] group-hover:text-[#F5EFE6]'
            }`}
          >
            <span>Book</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
