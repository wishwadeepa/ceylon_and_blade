'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Scissors } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { salonConfig } from '@/data/siteConfig';

const RITUAL_CARDS = [
  {
    index: '01',
    title: 'The Consultation',
    subtitle: 'Structure & Growth Mapping',
    copy: 'Every session starts by studying crown density, natural parting, and facial geometry before lifting shears.',
    image: '/images/hero_barber_clippers_1795771806907.jpg',
  },
  {
    index: '02',
    title: 'Shear & Taper',
    subtitle: 'Architectural Precision',
    copy: 'Scissor-over-comb shaping paired with clean clipper gradients built to grow out gracefully over four weeks.',
    image: '/images/editorial_shop_interior_1795771806772.jpg',
  },
  {
    index: '03',
    title: 'The Hot Towel',
    subtitle: 'Eucalyptus & Straight Razor',
    copy: 'Three steamed towels, whipped sandalwood lather, and chilled alum stone to calm skin in warm Colombo air.',
    image: '/images/product_horn_comb_1795771841917.jpg',
  },
  {
    index: '04',
    title: 'The Finish',
    subtitle: 'Small-Batch Apothecary',
    copy: 'Completed with dry volcanic clay or Kandy cedarwood beard oil—lightweight, matte, and residue-free.',
    image: '/images/grooming_apothecary_line_1795771808391.jpg',
  },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function RitualCardFan() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [hasAutoFlipped, setHasAutoFlipped] = useState(false);

  // Fan & sequentially flip cards automatically when scrolled into view
  useEffect(() => {
    if (!inView || hasAutoFlipped) return;
    setHasAutoFlipped(true);

    if (prefersReducedMotion) {
      setFlippedMap({ '01': true, '02': true, '03': true, '04': true });
      return;
    }

    RITUAL_CARDS.forEach((card, idx) => {
      window.setTimeout(() => {
        setFlippedMap((prev) => ({ ...prev, [card.index]: true }));
      }, 360 + idx * 140);
    });
  }, [inView, hasAutoFlipped, prefersReducedMotion]);

  const toggleFlip = (index: string) => {
    setFlippedMap((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section className="overflow-hidden bg-[#F7F3EC] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="text-center">
          <p className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-semibold tracking-[-0.03em] text-[#9E4B24]">
            Your Craft,
          </p>
        </div>

        {/* 4-Card Fan & 3D Flip Grid */}
        <div
          ref={containerRef}
          className="my-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {RITUAL_CARDS.map((card, idx) => {
            const isFlipped = Boolean(flippedMap[card.index]);
            const fanSpreadX = prefersReducedMotion
              ? 0
              : (1.5 - idx) * 60;
            const fanTilt = prefersReducedMotion
              ? 0
              : (idx - 1.5) * 2.2;

            return (
              <motion.div
                key={card.index}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: fanSpreadX, rotate: (idx - 1.5) * -4, scale: 0.94 }
                }
                animate={
                  inView
                    ? { opacity: 1, x: 0, rotate: fanTilt, scale: 1 }
                    : undefined
                }
                whileHover={prefersReducedMotion ? undefined : { y: -8, rotate: 0 }}
                transition={{
                  duration: 0.78,
                  delay: idx * 0.06,
                  ease: EASE_EDITORIAL,
                }}
                style={{ perspective: 1200 }}
                className="h-[340px] sm:h-[370px] will-change-transform"
              >
                <button
                  type="button"
                  onClick={() => toggleFlip(card.index)}
                  aria-label={`${card.title} — click to flip ritual card`}
                  data-cursor-label="Flip"
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative h-full w-full text-left cursor-pointer"
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="relative h-full w-full"
                  >
                    {/* Card Back (Deep Espresso Monogram) */}
                    <div
                      style={{ backfaceVisibility: 'hidden' }}
                      className="absolute inset-0 flex flex-col items-center justify-between rounded-xl bg-[#17120F] p-6 text-[#F5EFE6] shadow-[0_20px_44px_rgba(23,18,15,0.22)]"
                    >
                      <span className="font-mono text-xs tracking-[0.2em] text-[#D98258]">
                        {card.index}
                      </span>
                      <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#F5EFE6]/25">
                        <span className="font-display text-lg font-semibold tracking-tight">
                          C&amp;B
                        </span>
                      </div>
                      <span className="text-[11px] tracking-[0.18em] uppercase text-[#C2B8AE]">
                        {salonConfig.cityLabel}
                      </span>
                    </div>

                    {/* Card Front (Warm Ivory Paper + Craft Photo) */}
                    <div
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                      className="absolute inset-0 flex flex-col justify-between rounded-xl bg-[#EDE6DA] p-5 text-[#1A1512] shadow-[0_20px_44px_rgba(23,18,15,0.1)]"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#9E4B24]">
                          <span className="font-mono tabular-nums">{card.index}</span>
                          <Scissors aria-hidden="true" className="h-3.5 w-3.5" />
                        </div>
                        <div className="mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#231B16]">
                          <img
                            src={card.image}
                            alt={card.title}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#9E4B24]">
                          {card.subtitle}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.02em]">
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#62564E]">
                          {card.copy}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </button>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-5 text-center">
          <p className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-semibold tracking-[-0.03em] text-[#9E4B24]">
            Our Tradition
          </p>
          <ActionButton href="/book" variant="copper" size="lg" withArrow>
            Book Appointment
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
