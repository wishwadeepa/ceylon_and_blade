'use client';

import React, { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Scissors } from 'lucide-react';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

/**
 * Razor-thin burnt-copper scroll progress thread pinned at the top of the viewport.
 */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#B85D32]"
    />
  );
}

/**
 * Masked line-by-line editorial text reveal.
 */
export function SplitTextReveal({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <Tag className={className}>{lines.join(' ')}</Tag>;
  }

  if (immediate) {
    return (
      <Tag className={className}>
        {lines.map((line, idx) => (
          <motion.span
            key={`${line}-${idx}`}
            className="block will-change-transform"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.5,
              delay: delay + idx * 0.08,
              ease: EASE_EDITORIAL,
            }}
          >
            {line}
          </motion.span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {lines.map((line, idx) => (
        <motion.span
          key={`${line}-${idx}`}
          className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.span
            className="block will-change-transform"
            variants={{
              hidden: { y: '100%', opacity: 0 },
              visible: { y: '0%', opacity: 1 },
            }}
            transition={{
              duration: 0.65,
              delay: delay + idx * 0.085,
              ease: EASE_EDITORIAL,
            }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * Editorial 1px rule that draws horizontally on scroll entry.
 */
export function ScrollRule({
  tone = 'light',
  className = '',
  delay = 0,
}: {
  tone?: 'light' | 'dark' | 'copper';
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const colorClass =
    tone === 'copper'
      ? 'bg-[#B85D32]'
      : tone === 'dark'
        ? 'bg-[#F5EFE6]/16'
        : 'bg-[#1A1512]/14';

  if (prefersReducedMotion) {
    return <div aria-hidden="true" className={`h-px w-full ${colorClass} ${className}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
      className={`h-px w-full origin-left will-change-transform ${colorClass} ${className}`}
    />
  );
}

/**
 * Scroll-linked parallax frame for editorial photography (transform-only).
 */
export function ParallaxFrame({
  src,
  alt,
  aspectRatioClass = 'aspect-[4/3]',
  objectPosition = 'center center',
  className = '',
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  aspectRatioClass?: string;
  objectPosition?: string;
  className?: string;
  caption?: string;
  priority?: boolean;
}) {
  const frameRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-6%', '6%']
  );

  return (
    <figure ref={frameRef} className={`relative ${className}`}>
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.65 }
        }
        whileInView={
          prefersReducedMotion
            ? undefined
            : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
        }
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
        className={`relative w-full overflow-hidden rounded-xl bg-[#231B16] ${aspectRatioClass}`}
      >
        {!hasError ? (
          <motion.img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            style={{ y, scale: prefersReducedMotion ? 1 : 1.13, objectPosition }}
            className="h-full w-full object-cover will-change-transform"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#231B16] to-[#17120F] p-6 text-center text-[#C2B8AE]">
            <Scissors aria-hidden="true" className="h-6 w-6 text-[#D98258]" />
            <span className="max-w-xs text-xs leading-relaxed">{alt}</span>
          </div>
        )}
      </motion.div>
      {caption && (
        <figcaption className="mt-3 text-xs text-[#62564E]">{caption}</figcaption>
      )}
    </figure>
  );
}

/**
 * Quiet editorial marquee band separating hero and content chapters.
 */
export function CraftMarquee({ items }: { items: string[] }) {
  const prefersReducedMotion = useReducedMotion();
  const repeated = [...items, ...items, ...items];

  return (
    <div
      aria-label="Studio disciplines"
      className="relative overflow-hidden border-y border-[#1A1512]/12 bg-[#EDE6DA] py-3.5 text-[#1A1512]"
    >
      {prefersReducedMotion ? (
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 text-xs font-medium tracking-[0.16em] uppercase text-[#62564E]">
          {items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      ) : (
        <div className="group flex w-max">
          <motion.div
            animate={{ x: ['0%', '-33.3333%'] }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="flex shrink-0 items-center gap-8 pr-8 will-change-transform group-hover:[animation-play-state:paused]"
          >
            {repeated.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-8 text-xs font-medium tracking-[0.18em] uppercase text-[#62564E] whitespace-nowrap"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#B85D32]" />
              </span>
            ))}
          </motion.div>
        </div>
      )}
    </div>
  );
}

/**
 * Subtle editorial page transition curtain on route changes.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0.72, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
