'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { salonConfig } from '@/data/siteConfig';
import type { HeroConfig } from '@/data/types';
import { ActionButton } from './ActionButton';
import { SplitTextReveal } from './MotionPrimitives';

interface HeroSectionProps {
  config?: HeroConfig;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ config = salonConfig.hero }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 75, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 75, damping: 24 });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const enableParallax = isDesktop && !prefersReducedMotion;

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', enableParallax ? '18%' : '0%']);
  const letterCY = useTransform(scrollYProgress, [0, 1], ['0px', enableParallax ? '-90px' : '0px']);
  const letterBY = useTransform(scrollYProgress, [0, 1], ['0px', enableParallax ? '96px' : '0px']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0px', enableParallax ? '34px' : '0px']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.88], [1, enableParallax ? 0.35 : 1]);

  const pointerCX = useTransform(springX, [-1, 1], enableParallax ? [-14, 14] : [0, 0]);
  const pointerBX = useTransform(springX, [-1, 1], enableParallax ? [16, -16] : [0, 0]);
  const pointerMediaY = useTransform(springY, [-1, 1], enableParallax ? [-8, 8] : [0, 0]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!enableParallax || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Split headline gracefully into balanced editorial lines
  const headlineLines =
    config.headline === 'Precision craft for hair and beard.'
      ? ['Precision craft', 'for hair and beard.']
      : [config.headline];

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Ceylon & Blade Hero"
      className="relative -mt-16 flex min-h-[92svh] w-full flex-col justify-end overflow-hidden bg-[#17120F] pt-28 pb-12 text-[#F5EFE6] sm:pt-32 sm:pb-16 lg:min-h-[95svh] lg:pb-20"
    >
      {/* Layer 1: Full-Bleed Warm Studio Clipper Media (No embedded graphics) */}
      <motion.div
        style={{ y: mediaY }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <motion.div
          style={{ y: pointerMediaY }}
          initial={prefersReducedMotion ? false : { scale: 1.12, opacity: 0.7 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.35, ease: EASE_EDITORIAL }}
          className="h-full w-full will-change-transform"
        >
          {!imgError ? (
            config.mediaType === 'video' && config.videoSrc && !prefersReducedMotion ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={config.imageSrc}
                aria-label={config.imageAlt}
                className="h-full w-full object-cover"
                style={{
                  objectPosition: isDesktop
                    ? config.objectPositionDesktop
                    : config.objectPositionMobile,
                }}
              >
                <source src={config.videoSrc} type="video/mp4" />
              </video>
            ) : (
              <img
                src={config.imageSrc}
                alt={config.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                style={{
                  objectPosition: isDesktop
                    ? config.objectPositionDesktop
                    : config.objectPositionMobile,
                }}
                className={`h-full w-full object-cover ${
                  !prefersReducedMotion ? 'hero-ambient-drift' : ''
                }`}
              />
            )
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#2C221C] via-[#1B1410] to-[#17120F]" />
          )}
        </motion.div>

        {/* Measured Dark Espresso Scrims for WCAG AA+ Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#17120F]/92 via-[#17120F]/62 to-[#17120F]/22"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17120F] via-[#17120F]/35 to-[#17120F]/45"
          style={{ opacity: config.overlayOpacity + 0.35 }}
        />
      </motion.div>

      {/* Layer 2: Oversized Ivory "C" and "B" Architectural Parallax Letterforms (Hero Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
      >
        <motion.span
          style={{ y: letterCY, x: pointerCX }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
          className="font-display absolute top-14 -left-6 text-[clamp(9rem,22vw,22rem)] leading-none font-bold tracking-[-0.05em] text-[#F5EFE6]/[0.075] will-change-transform sm:top-16 sm:left-4 lg:top-12 lg:left-8"
        >
          C
        </motion.span>
        <motion.span
          style={{ y: letterBY, x: pointerBX }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.1, ease: EASE_EDITORIAL }}
          className="font-display absolute -right-4 bottom-6 text-[clamp(9rem,22vw,22rem)] leading-none font-bold tracking-[-0.05em] text-[#F5EFE6]/[0.085] will-change-transform sm:right-6 sm:bottom-10 lg:right-12 lg:bottom-8"
        >
          B
        </motion.span>
      </div>

      {/* Layer 3: Foreground HTML Editorial Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 mx-auto w-full max-w-[1200px] px-5 sm:px-8"
      >
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-3 text-xs font-medium tracking-[0.18em] uppercase text-[#D98258]">
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
              className="inline-block h-px w-8 origin-left bg-[#D98258]"
            />
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_EDITORIAL }}
            >
              {config.locationLabel}
            </motion.span>
          </div>

          <SplitTextReveal
            as="h1"
            immediate
            delay={0.12}
            lines={headlineLines}
            className="font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F5EFE6]"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: EASE_EDITORIAL }}
            className="mt-5 max-w-[50ch] text-[15px] leading-[1.65] text-[#E6DDD1] sm:text-base"
          >
            {config.supportingText}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44, ease: EASE_EDITORIAL }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <ActionButton href={config.primaryCtaHref} variant="copper" size="lg" withArrow>
              {config.primaryCtaLabel}
            </ActionButton>
            <ActionButton href={config.secondaryCtaHref} variant="outline-ivory" size="lg">
              {config.secondaryCtaLabel}
            </ActionButton>
          </motion.div>
        </div>

        {/* Quiet Architectural Footer Rule inside Hero */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.56, ease: EASE_EDITORIAL }}
          className="mt-12 flex flex-col gap-3 border-t border-[#F5EFE6]/16 pt-5 text-xs text-[#C2B8AE] sm:mt-16 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>{salonConfig.neighborhood}</span>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <span className="font-mono tabular-nums">
              Tue – Sat 09:30 – 20:00 · Sun 10:00 – 17:00
            </span>
            {!prefersReducedMotion && (
              <a
                href="#studio-intro"
                aria-label="Scroll to studio introduction"
                className="hidden items-center gap-1.5 text-[#D98258] transition-colors hover:text-[#F5EFE6] md:inline-flex"
              >
                <span>Scroll</span>
                <motion.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
                </motion.span>
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
