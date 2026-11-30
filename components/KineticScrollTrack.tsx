'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const TRACK_ONE = [
  { label: 'Scissor Tailoring', img: '/images/cut_scissor_tailoring_1795958757279.jpg' },
  { label: 'Long Hair Sculpt', img: '/images/cut_long_sculpt_1795958759126.jpg' },
  { label: 'Tapered Crop & Texture', img: '/images/cut_tapered_crop_1795958758007.jpg' },
];

const TRACK_TWO = [
  { label: 'Precision Skin Fade', img: '/images/cut_skin_fade_1795958758553.jpg' },
  { label: 'Straight-Razor Shave', img: '/images/shave_hot_towel_1795958760013.jpg' },
  { label: 'Beard & Matte Styling', img: '/images/beard_matte_styling_1795958761115.jpg' },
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
    prefersReducedMotion ? ['0%', '0%'] : ['-14%', '2%']
  );

  const trackTwoX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['2%', '-14%']
  );

  return (
    <section
      ref={containerRef}
      aria-label="Cuts and Styling"
      className="overflow-hidden border-y border-[#1A1512]/12 bg-[#EDE6DA] py-10 sm:py-14"
    >
      <div className="space-y-5 sm:space-y-7">
        {/* Track 1: Scrubs Right on Scroll */}
        <motion.div
          style={{ x: trackOneX }}
          className="flex w-max items-center gap-6 will-change-transform sm:gap-10"
        >
          {[...TRACK_ONE, ...TRACK_ONE, ...TRACK_ONE].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex shrink-0 items-center gap-5 sm:gap-7"
            >
              <div className="h-16 w-24 overflow-hidden rounded-xl bg-[#231B16] shadow-[0_8px_20px_rgba(23,18,15,0.12)] sm:h-24 sm:w-36">
                <img
                  src={item.img}
                  alt={item.label}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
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
          {[...TRACK_TWO, ...TRACK_TWO, ...TRACK_TWO].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex shrink-0 items-center gap-5 sm:gap-7"
            >
              <span
                style={{ color: 'rgba(158, 75, 36, 0.2)' }}
                className="font-display text-2xl font-medium tracking-[-0.025em] whitespace-nowrap sm:text-4xl"
              >
                {item.label}
              </span>
              <div className="h-16 w-24 overflow-hidden rounded-xl bg-[#231B16] shadow-[0_8px_20px_rgba(23,18,15,0.12)] sm:h-24 sm:w-36">
                <img
                  src={item.img}
                  alt={item.label}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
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
