'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Scissors } from 'lucide-react';
import { barbersData } from '@/data/barbers';
import { ActionButton } from './ActionButton';
import { useMobileCenterActive } from './useMobileCenterActive';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function BarberDeckShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mobileActiveId = useMobileCenterActive(sectionRef);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeId, setActiveId] = useState<string>(barbersData[0].id);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  useEffect(() => {
    if (mobileActiveId) setActiveId(mobileActiveId);
  }, [mobileActiveId]);

  const enableDeck = isDesktop && !prefersReducedMotion;

  const leftRotate = useTransform(scrollYProgress, [0, 1], [enableDeck ? -6 : 0, 0]);
  const leftY = useTransform(scrollYProgress, [0, 1], [enableDeck ? 52 : 0, 0]);

  const centerY = useTransform(scrollYProgress, [0, 1], [enableDeck ? -22 : 0, 0]);

  const rightRotate = useTransform(scrollYProgress, [0, 1], [enableDeck ? 6 : 0, 0]);
  const rightY = useTransform(scrollYProgress, [0, 1], [enableDeck ? 52 : 0, 0]);

  const transforms = [
    { rotate: leftRotate, y: leftY },
    { rotate: 0, y: centerY },
    { rotate: rightRotate, y: rightY },
  ];

  return (
    <div ref={sectionRef} className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
      {barbersData.map((barber, idx) => {
        const isActive = activeId === barber.id;
        const motionStyle = transforms[idx] ?? { rotate: 0, y: 0 };

        return (
          <motion.article
            key={barber.id}
            data-center-active-id={barber.id}
            style={motionStyle}
            onMouseEnter={() => setActiveId(barber.id)}
            onFocus={() => setActiveId(barber.id)}
            whileHover={prefersReducedMotion ? undefined : { y: -8 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="group relative flex h-full flex-col justify-between border-b border-[#1A1512]/12 pb-8 will-change-transform"
          >
            {/* Active Copper Underline Sweep */}
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ scaleX: isActive ? 1 : 0 }}
                transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute right-0 -bottom-px left-0 h-[2px] origin-left bg-[#B85D32]"
              />
            )}

            <div>
              <div
                data-cursor-label="Profile"
                className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#231B16]"
              >
                <motion.img
                  src={barber.portraitUrl}
                  alt={barber.portraitAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: isActive ? 1.05 : 1 }
                  }
                  transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                  className="h-full w-full object-cover object-top will-change-transform"
                />

                {/* Editorial Frame Corner Accent on Active */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: isActive ? 1 : 0 }
                  }
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute inset-3 rounded-lg border border-[#F5EFE6]/30"
                />

                <motion.div
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: isActive ? 0 : 12, opacity: isActive ? 1 : 0 }
                  }
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#17120F]/95 via-[#17120F]/65 to-transparent px-4 pt-10 pb-4 text-[#F5EFE6]"
                >
                  <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#D98258]">
                    {barber.specialties[0]}
                  </span>
                  <Scissors className="h-3.5 w-3.5 text-[#D98258]" />
                </motion.div>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#1A1512]">
                    {barber.name}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#62564E]">
                    {barber.experienceYears} yrs
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#9E4B24]">
                  {barber.role}
                </p>
                <p className="mt-2.5 text-xs text-[#62564E]">
                  {barber.specialties.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <ActionButton
                href={`/book?barber=${barber.slug}`}
                variant={isActive ? 'copper' : 'outline-dark'}
                size="sm"
                withArrow
              >
                Book with {barber.firstName}
              </ActionButton>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
