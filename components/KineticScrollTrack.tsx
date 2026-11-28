'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const TRACK_ONE = [
  { label: 'Scissor Tailoring', img: '/images/hero_barber_clippers_1795771806907.jpg' },
  { label: 'Walnut & Travertine', img: '/images/editorial_shop_interior_1795771806772.jpg' },
  { label: 'Cedarwood Oil', img: '/images/product_beard_oil_1795771835523.jpg' },
  { label: 'Ward Place · 07', img: '/images/barber_portrait_one_1795771807693.jpg' },
];

const TRACK_TWO = [
  { label: 'Straight-Razor Shave', img: '/images/barber_portrait_three_1795771808569.jpg' },
  { label: 'Volcanic Matte Clay', img: '/images/product_matte_clay_1795771835236.jpg' },
  { label: 'Carved Horn Comb', img: '/images/product_horn_comb_1795771841917.jpg' },
  { label: 'Precision Skin Fade', img: '/images/barber_portrait_two_1795771807956.jpg' },
];

export function KineticScrollTrack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const trackOneX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-10%', '6%']
  );

  const trackTwoX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['6%', '-12%']
  );

  return (
    <section
      ref={containerRef}
      aria-label="Studio Craft Disciplines"
      className="overflow-hidden border-y border-[#1A1512]/12 bg-[#EDE6DA] py-10 sm:py-14"
    >
      <div className="space-y-5 sm:space-y-7">
        {/* Track 1: Scrubs Right on Scroll */}
        <motion.div
          style={{ x: trackOneX }}
          className="flex w-max items-center gap-6 will-change-transform sm:gap-10"
        >
          {[...TRACK_ONE, ...TRACK_ONE].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex shrink-0 items-center gap-5 sm:gap-7"
            >
              <div className="h-16 w-24 overflow-hidden bg-[#231B16] shadow-[0_8px_20px_rgba(23,18,15,0.12)] sm:h-24 sm:w-36">
                <img
                  src={item.img}
                  alt={item.label}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#1A1512] whitespace-nowrap sm:text-4xl">
                {item.label}
              </span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#B85D32]" />
            </div>
          ))}
        </motion.div>

        {/* Track 2: Scrubs Left on Scroll */}
        <motion.div
          style={{ x: trackTwoX }}
          className="flex w-max items-center gap-6 will-change-transform sm:gap-10"
        >
          {[...TRACK_TWO, ...TRACK_TWO].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex shrink-0 items-center gap-5 sm:gap-7"
            >
              <span className="font-display text-2xl font-medium tracking-[-0.025em] text-[#62564E] whitespace-nowrap sm:text-4xl">
                {item.label}
              </span>
              <div className="h-16 w-24 overflow-hidden bg-[#231B16] shadow-[0_8px_20px_rgba(23,18,15,0.12)] sm:h-24 sm:w-36">
                <img
                  src={item.img}
                  alt={item.label}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <span aria-hidden="true" className="h-px w-8 bg-[#B85D32]/60" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
