'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

interface BarberChapter {
  id: string;
  title: string;
  leftImg: string;
  leftAlt: string;
  rightImg: string;
  rightAlt: string;
  caption: string;
}

const BARBER_CHAPTERS: BarberChapter[] = [
  {
    id: 'haircuts',
    title: 'Haircuts',
    leftImg: '/images/cut_scissor_tailoring_1795958757279.jpg',
    leftAlt: 'Barber layering hair with Japanese steel shears and comb',
    rightImg: '/images/cut_long_sculpt_1795958759126.jpg',
    rightAlt: 'Hand-layered medium haircut tailored for natural movement',
    caption: '01 · Scissor Tailoring',
  },
  {
    id: 'skin-fades',
    title: 'Skin Fades',
    leftImg: '/images/cut_skin_fade_1795958758553.jpg',
    leftAlt: 'Clean zero skin fade and clipper contour work',
    rightImg: '/images/cut_tapered_crop_1795958758007.jpg',
    rightAlt: 'Textured crop with sharp tapered temple work',
    caption: '02 · Precision Taper',
  },
  {
    id: 'hot-towels',
    title: 'Hot Towels',
    leftImg: '/images/shave_hot_towel_1795958760013.jpg',
    leftAlt: 'Traditional steamed hot-towel straight-razor shave',
    rightImg: '/images/hero_barber_clippers_1795771806907.jpg',
    rightAlt: 'Straight razor and barber preparation at the station',
    caption: '03 · Straight-Razor Shave',
  },
  {
    id: 'beard-craft',
    title: 'Beard Craft',
    leftImg: '/images/beard_matte_styling_1795958761115.jpg',
    leftAlt: 'Sharply sculpted full beard and matte styling',
    rightImg: '/images/barber_portrait_two_1795771807956.jpg',
    rightAlt: 'Barber detailing beard proportions in the mirror',
    caption: '04 · Beard Architecture',
  },
  {
    id: 'barbershop',
    title: 'Barbershop',
    leftImg: '/images/editorial_shop_interior_1795771806772.jpg',
    leftAlt: 'Leather barber chairs and walnut stations on Ward Place',
    rightImg: '/images/barber_portrait_one_1795771807693.jpg',
    rightAlt: 'Senior barber welcoming a client in Cinnamon Gardens',
    caption: '05 · Ward Place Studio',
  },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
const LINE_STEP_PX = 54;

function PinnedScrollLine({
  chapter,
  index,
  activeIndex,
  activeFloat,
  prefersReducedMotion,
}: {
  chapter: BarberChapter;
  index: number;
  activeIndex: number;
  activeFloat: MotionValue<number>;
  prefersReducedMotion: boolean | null;
}) {
  const isActive = activeIndex === index;

  // Swells larger than normal size as activeFloat passes this line's index
  const scale = useTransform(
    activeFloat,
    [index - 2, index - 1, index, index + 1, index + 2],
    [0.88, 0.98, 1.18, 0.98, 0.88]
  );
  const opacity = useTransform(
    activeFloat,
    [index - 2, index - 1, index, index + 1, index + 2],
    [0.2, 0.48, 1, 0.48, 0.2]
  );

  return (
    <div className="flex h-[54px] items-center justify-center">
      {prefersReducedMotion ? (
        <span
          className={`block font-display text-[clamp(2rem,7.2vw,3.35rem)] font-semibold leading-[1.02] tracking-[-0.03em] ${
            isActive ? 'text-[#1A1512]' : 'text-[#62564E]/60'
          }`}
        >
          {chapter.title}
        </span>
      ) : (
        <motion.span
          style={{ scale, opacity }}
          className={`block origin-center whitespace-nowrap font-display text-[clamp(2rem,7.2vw,3.35rem)] font-semibold leading-[1.02] tracking-[-0.03em] transition-colors duration-300 will-change-transform md:text-[clamp(2.15rem,3.6vw,3.35rem)] ${
            isActive ? 'text-[#1A1512]' : 'text-[#62564E]'
          }`}
        >
          {chapter.title}
        </motion.span>
      )}
    </div>
  );
}

function FloatingStageCard({
  activeId,
  showImages,
  side,
  src,
  alt,
  className,
}: {
  activeId: string;
  showImages: boolean;
  side: 'left' | 'right';
  src: string;
  alt: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isLeft = side === 'left';

  // 180deg halfway Y-axis spin: enters edge-on (-90deg), faces camera (0deg), exits opposite edge-on (+90deg)
  return (
    <div
      className={className}
      style={{
        perspective: '1100px',
        transform: `rotate(${isLeft ? -3 : 3}deg)`,
      }}
    >
      <AnimatePresence mode="wait">
        {showImages && (
          <motion.div
            key={`${side}-${activeId}`}
            initial={
              prefersReducedMotion
                ? false
                : {
                    rotateY: isLeft ? -90 : 90,
                    opacity: 0,
                    scale: 0.92,
                  }
            }
            animate={{
              rotateY: 0,
              opacity: 1,
              scale: 1,
            }}
            exit={
              prefersReducedMotion
                ? undefined
                : {
                    rotateY: isLeft ? 90 : -90,
                    opacity: 0,
                    scale: 0.92,
                  }
            }
            transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
            style={{ transformStyle: 'preserve-3d' }}
            className="overflow-hidden rounded-xl bg-[#231B16] shadow-[0_14px_36px_rgba(23,18,15,0.16)] will-change-transform"
          >
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              className="aspect-[3/4] w-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ScrollEthosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showImages, setShowImages] = useState(false);

  // Waits until section top reaches viewport top (fully visible), then scrubs through all lines before unpinning
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const maxIdx = BARBER_CHAPTERS.length - 1;
  const activeFloat = useTransform(scrollYProgress, [0.06, 0.94], [0, maxIdx]);
  const centerColumnY = useTransform(
    activeFloat,
    (v) => (maxIdx / 2 - v) * LINE_STEP_PX
  );

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    // Images only appear while actively scrolling through the pinned text lines (hidden on enter & exit)
    const insideTextScroll = latest > 0.015 && latest < 0.97;
    setShowImages((prev) => (prev === insideTextScroll ? prev : insideTextScroll));
  });

  useMotionValueEvent(activeFloat, 'change', (val) => {
    const clamped = Math.max(0, Math.min(maxIdx, Math.round(val)));
    setActiveIndex((prev) => (prev === clamped ? prev : clamped));
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowImages(true);
      return;
    }
    const latest = scrollYProgress.get();
    setShowImages(latest > 0.015 && latest < 0.97);
  }, [prefersReducedMotion, scrollYProgress]);

  const activeChapter = BARBER_CHAPTERS[activeIndex] ?? BARBER_CHAPTERS[0];

  return (
    <section
      ref={sectionRef}
      aria-label="Our Barbershop Craft"
      className={`relative overflow-x-clip bg-[#F7F3EC] ${
        prefersReducedMotion ? 'py-24' : 'h-[280vh] sm:h-[300vh] md:h-[320vh]'
      }`}
    >
      <div
        className={
          prefersReducedMotion
            ? 'relative mx-auto max-w-[1280px] px-5 sm:px-8'
            : 'sticky top-0 flex h-screen w-full items-center overflow-hidden pt-14'
        }
      >
        <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          {/* Layer 1 (z-0): Matching Photos (Only visible while text is scrolling) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <FloatingStageCard
              activeId={activeChapter.id}
              showImages={showImages}
              side="left"
              src={activeChapter.leftImg}
              alt={activeChapter.leftAlt}
              className="absolute -top-24 left-3 w-28 sm:-top-24 sm:left-8 sm:w-36 md:top-1/2 md:left-[10%] md:w-36 md:-translate-y-[74%] lg:left-[13%] lg:w-48 lg:-translate-y-[72%] xl:left-[15%] xl:w-56 xl:-translate-y-[70%]"
            />
            <FloatingStageCard
              activeId={activeChapter.id}
              showImages={showImages}
              side="right"
              src={activeChapter.rightImg}
              alt={activeChapter.rightAlt}
              className="absolute right-3 -bottom-24 w-28 sm:right-8 sm:-bottom-24 sm:w-36 md:top-1/2 md:right-[10%] md:bottom-auto md:w-36 md:-translate-y-[26%] lg:right-[13%] lg:w-48 lg:-translate-y-[28%] xl:right-[15%] xl:w-56 xl:-translate-y-[30%]"
            />
          </div>

          {/* Layer 2 (z-10): 3-Column Editorial Band with Counter-Diagonal Text Outside Images */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8">
            {/* Left Kicker Shifted Lower Outside Left Image */}
            <div className="relative z-10 text-center md:col-span-3 md:translate-y-24 md:text-left lg:translate-y-28 xl:translate-y-32">
              <p className="text-xs font-medium leading-relaxed tracking-[0.16em] uppercase text-[#9E4B24]">
                Our Barbershop
              </p>
            </div>

            {/* Center Tightly Stacked Scrolling & Swelling Lines */}
            <div className="relative z-20 overflow-visible py-4 text-center md:col-span-6">
              <motion.div
                style={prefersReducedMotion ? undefined : { y: centerColumnY }}
                className="will-change-transform"
              >
                {BARBER_CHAPTERS.map((chapter, idx) => (
                  <PinnedScrollLine
                    key={chapter.id}
                    chapter={chapter}
                    index={idx}
                    activeIndex={activeIndex}
                    activeFloat={activeFloat}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                ))}
              </motion.div>
            </div>

            {/* Right Copper Uppercase Note Shifted Higher Outside Right Image */}
            <div className="relative z-10 text-center md:col-span-3 md:-translate-y-24 md:text-right lg:-translate-y-28 xl:-translate-y-32">
              <p className="mx-auto max-w-[24ch] text-xs font-medium leading-relaxed tracking-[0.16em] uppercase text-[#9E4B24] md:mx-0 md:ml-auto">
                Haircuts, skin fades, and straight-razor shaves in Colombo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
