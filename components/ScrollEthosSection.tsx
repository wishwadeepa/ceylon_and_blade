'use client';

import React, { useRef } from 'react';
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

const VALUES_LIST = [
  'Bespoke',
  'Precision',
  'Patience',
  'Discipline',
  'Colombo',
];

// Positioned strictly in outer top/bottom corners with horizontal clearance outside the text grid
const FLOATING_THUMBS = [
  {
    src: '/images/product_beard_oil_1795771835523.jpg',
    alt: 'Amber glass cedarwood beard oil',
    positionClass: 'top-4 left-0 xl:left-4',
    sizeClass: 'w-24 lg:w-28 xl:w-36 aspect-[4/3]',
    yRange: [30, -45] as [number, number],
    rotateRange: [-5, 2] as [number, number],
  },
  {
    src: '/images/product_horn_comb_1795771841917.jpg',
    alt: 'Hand-carved horn comb and brass shears',
    positionClass: 'top-4 right-0 xl:right-4',
    sizeClass: 'w-24 lg:w-28 xl:w-36 aspect-[3/4]',
    yRange: [45, -50] as [number, number],
    rotateRange: [5, -2] as [number, number],
  },
  {
    src: '/images/product_matte_clay_1795771835236.jpg',
    alt: 'Matte volcanic clay jar',
    positionClass: 'bottom-4 left-0 xl:left-6',
    sizeClass: 'w-24 lg:w-28 xl:w-36 aspect-[4/3]',
    yRange: [50, -30] as [number, number],
    rotateRange: [4, -3] as [number, number],
  },
  {
    src: '/images/product_salt_tonic_1795771837506.jpg',
    alt: 'Sea salt grooming tonic bottle',
    positionClass: 'bottom-4 right-0 xl:right-6',
    sizeClass: 'w-24 lg:w-28 xl:w-36 aspect-[4/3]',
    yRange: [40, -55] as [number, number],
    rotateRange: [-4, 3] as [number, number],
  },
];

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const start = (index / total) * 0.62 + 0.1;
  const peak = start + 0.14;
  const end = Math.min(peak + 0.22, 0.98);

  const opacity = useTransform(progress, [start, peak, end], [0.16, 1, 0.42]);
  const x = useTransform(progress, [start, peak], [-12, 0]);

  if (prefersReducedMotion) {
    return (
      <span className="block font-display text-[clamp(2.4rem,5.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#1A1512]">
        {word}
      </span>
    );
  }

  return (
    <motion.span
      style={{ opacity, x }}
      className="block font-display text-[clamp(2.4rem,5.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#1A1512] will-change-transform"
    >
      {word}
    </motion.span>
  );
}

function FloatingThumb({
  thumb,
  progress,
}: {
  thumb: (typeof FLOATING_THUMBS)[number];
  progress: MotionValue<number>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const y = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : thumb.yRange
  );
  const rotate = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : thumb.rotateRange
  );

  return (
    <motion.div
      style={{ y, rotate }}
      className={`pointer-events-none hidden xl:block absolute z-0 overflow-hidden bg-[#231B16] shadow-[0_18px_40px_rgba(23,18,15,0.14)] will-change-transform ${thumb.positionClass} ${thumb.sizeClass}`}
    >
      <img
        src={thumb.src}
        alt={thumb.alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}

export function ScrollEthosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.25'],
  });

  return (
    <section
      ref={sectionRef}
      aria-label="What we are built on"
      className="relative overflow-hidden bg-[#F7F3EC] py-24 sm:py-32 lg:py-40"
    >
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8">
        {FLOATING_THUMBS.map((thumb) => (
          <FloatingThumb key={thumb.alt} thumb={thumb} progress={scrollYProgress} />
        ))}

        {/* Centered Editorial Grid with Dedicated Lateral Gutters on Desktop */}
        <div className="relative z-10 mx-auto grid max-w-[880px] grid-cols-1 items-center gap-8 py-6 md:grid-cols-12 xl:py-14">
          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9E4B24]">
              What We&rsquo;re Built On
            </p>
          </div>

          <div className="text-left md:col-span-6 md:text-center">
            {VALUES_LIST.map((word, idx) => (
              <ScrollWord
                key={word}
                word={word}
                index={idx}
                total={VALUES_LIST.length}
                progress={scrollYProgress}
              />
            ))}
          </div>

          <div className="md:col-span-3 md:text-right">
            <p className="text-xs leading-relaxed text-[#62564E] md:ml-auto md:max-w-[20ch]">
              Unhurried appointments tailored to tropical humidity and natural form.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
