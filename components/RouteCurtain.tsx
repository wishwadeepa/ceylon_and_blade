'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { salonConfig } from '@/data/siteConfig';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Ceylon & Blade',
  '/services': 'Services',
  '/barbers': 'Barbers',
  '/about': 'About',
  '/shop': 'Shop',
  '/checkout': 'Checkout',
  '/contact': 'Contact',
  '/book': 'Book Appointment',
};

function getTitleForPath(path: string): string {
  const clean = path.split('?')[0] || '/';
  return ROUTE_TITLES[clean] ?? 'Ceylon & Blade';
}

const EASE_SILK = [0.22, 1, 0.36, 1] as const;
const EASE_EXPAND = [0.32, 0, 0.2, 1] as const;

// Single "C" brush stroke running from above the top edge to below the bottom edge across the middle
const C_BRUSH_PATH =
  'M 1220,-130 C 560,-30 480,220 480,450 C 480,680 560,930 1220,1030';

export function RouteCurtain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<'idle' | 'entering' | 'exiting'>('idle');
  const [transitionTitle, setTransitionTitle] = useState<string>('Ceylon & Blade');
  const pendingHrefRef = useRef<string | null>(null);
  const currentPathRef = useRef<string>(pathname);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href');
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('http') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('mailto:') ||
        anchor.target === '_blank' ||
        anchor.hasAttribute('download')
      ) {
        return;
      }

      const targetPathOnly = rawHref.split('?')[0] || '/';
      const currentFull = `${window.location.pathname}${window.location.search}`;
      if (
        rawHref === currentFull ||
        (rawHref === window.location.pathname && !rawHref.includes('?'))
      ) {
        return;
      }

      e.preventDefault();
      clearTimers();

      pendingHrefRef.current = rawHref;
      setTransitionTitle(getTitleForPath(targetPathOnly));
      setPhase('entering');

      // Navigate only once the expanded "C" shape completely covers the current page
      const navTimer = window.setTimeout(() => {
        if (pendingHrefRef.current) {
          router.push(pendingHrefRef.current);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      }, 820);

      // Allow the new page to settle behind the expanded "C" shape before shrinking
      const exitTimer = window.setTimeout(() => {
        setPhase('exiting');
      }, 1200);

      const doneTimer = window.setTimeout(() => {
        setPhase('idle');
        pendingHrefRef.current = null;
      }, 1860);

      timersRef.current.push(navTimer, exitTimer, doneTimer);
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      clearTimers();
    };
  }, [prefersReducedMotion, router, clearTimers]);

  useEffect(() => {
    if (prefersReducedMotion) {
      currentPathRef.current = pathname;
      return;
    }

    if (currentPathRef.current !== pathname) {
      currentPathRef.current = pathname;
      if (!pendingHrefRef.current && phase === 'idle') {
        setTransitionTitle(getTitleForPath(pathname));
        setPhase('exiting');
        const t = window.setTimeout(() => setPhase('idle'), 660);
        timersRef.current.push(t);
      }
    }
  }, [pathname, phase, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <>
      <AnimatePresence>
        {phase !== 'idle' && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[95] overflow-hidden"
          >
            {/* Single-Color "C" Brush: Draws Top-to-Bottom, Expands Sideways, Then Shrinks to Nothing */}
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full"
            >
              {/* Phase 1 (Enter): Crisp "C" brush stroke sweeps from top edge to bottom edge */}
              {phase === 'entering' && (
                <motion.path
                  d={C_BRUSH_PATH}
                  fill="none"
                  stroke="#A85028"
                  strokeWidth={110}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.36, ease: EASE_SILK }}
                />
              )}

              {/* Phase 2 & 3: Expanded "C" grows smoothly from its sides, holds during route change, then shrinks to nothing */}
              <motion.path
                d={C_BRUSH_PATH}
                fill="none"
                stroke="#A85028"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={
                  phase === 'entering'
                    ? { strokeWidth: 110, opacity: 0 }
                    : { strokeWidth: 1750, opacity: 1 }
                }
                animate={
                  phase === 'entering'
                    ? { strokeWidth: 1750, opacity: 1 }
                    : { strokeWidth: 0, opacity: 0 }
                }
                transition={
                  phase === 'entering'
                    ? {
                        opacity: { duration: 0.01, delay: 0.34 },
                        strokeWidth: { duration: 0.44, delay: 0.34, ease: EASE_EXPAND },
                      }
                    : {
                        strokeWidth: { duration: 0.56, delay: 0.06, ease: EASE_SILK },
                        opacity: { duration: 0.12, delay: 0.5, ease: 'linear' },
                      }
                }
              />
            </svg>

            {/* Centered Editorial Page Title During Transition */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: phase === 'entering' ? 1 : 0,
                y: phase === 'entering' ? 0 : -10,
              }}
              transition={{
                duration: phase === 'entering' ? 0.24 : 0.16,
                delay: phase === 'entering' ? 0.48 : 0,
                ease: EASE_SILK,
              }}
              className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center text-[#F7F3EC]"
            >
              <span className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold tracking-[-0.025em]">
                {transitionTitle}
              </span>
              <span className="mt-3 text-[11px] tracking-[0.22em] uppercase text-[#F7F3EC]/85">
                {salonConfig.brandName} · {salonConfig.cityLabel}
              </span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div>{children}</div>
    </>
  );
}
