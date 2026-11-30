'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { servicesData } from '@/data/services';
import { formatLkr } from '@/data/siteConfig';
import { ActionButton } from './ActionButton';
import { useMobileCenterActive } from './useMobileCenterActive';

const SERVICE_MEDIA_MAP: Record<
  string,
  { leftImg: string; rightImg: string; leftAlt: string; rightAlt: string }
> = {
  'svc-tailored-cut': {
    leftImg: '/images/hero_barber_clippers_1795771806907.jpg',
    rightImg: '/images/editorial_shop_interior_1795771806772.jpg',
    leftAlt: 'Tailored scissor and clipper finish',
    rightAlt: 'Ward Place barber chair',
  },
  'svc-skin-fade': {
    leftImg: '/images/barber_portrait_two_1795771807956.jpg',
    rightImg: '/images/hero_barber_clippers_1795771806907.jpg',
    leftAlt: 'Fade specialist Dinesh Jayawardena',
    rightAlt: 'Clean skin-fade clipper taper',
  },
  'svc-hot-towel-shave': {
    leftImg: '/images/barber_portrait_three_1795771808569.jpg',
    rightImg: '/images/product_horn_comb_1795771841917.jpg',
    leftAlt: 'Steamed hot-towel straight-razor shave',
    rightAlt: 'Linen towels and brass shears',
  },
  'svc-beard-architecture': {
    leftImg: '/images/product_beard_oil_1795771835523.jpg',
    rightImg: '/images/barber_portrait_one_1795771807693.jpg',
    leftAlt: 'Kandy cedarwood beard oil',
    rightAlt: 'Beard shaping by Kasun Perera',
  },
  'svc-ceylon-ritual': {
    leftImg: '/images/grooming_apothecary_line_1795771808391.jpg',
    rightImg: '/images/editorial_shop_interior_1795771806772.jpg',
    leftAlt: 'Complete Ceylon Apothecary finishing ritual',
    rightAlt: 'Daylight studio on Ward Place',
  },
};

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ServicesHoverStage() {
  const showcaseServices = servicesData.slice(0, 5);
  const [activeId, setActiveId] = useState<string>(showcaseServices[0].id);
  const serviceListRef = useRef<HTMLDivElement>(null);
  const mobileActiveId = useMobileCenterActive(serviceListRef);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (mobileActiveId) setActiveId(mobileActiveId);
  }, [mobileActiveId]);

  const activeMedia =
    SERVICE_MEDIA_MAP[activeId] ?? SERVICE_MEDIA_MAP['svc-tailored-cut'];

  return (
    <section className="relative overflow-hidden bg-[#F7F3EC] py-20 text-[#1A1512] lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#1A1512]/12 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9E4B24]">
              What We Do · Under One Roof
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              Signature Services
            </h2>
          </div>
          <ActionButton href="/services" variant="outline-dark" size="sm" withArrow>
            All 8 Services &amp; Rates
          </ActionButton>
        </div>

        {/* Relative Stage with Clean Lateral Gutters for Floating Photos on Desktop */}
        <div className="relative">
          {/* Left Floating Photo */}
          <div className="pointer-events-none hidden xl:block absolute top-1/2 left-0 z-20 w-44 -translate-y-1/2">
            <AnimatePresence mode="wait">
              <motion.div
                key={`left-${activeId}`}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 20, rotate: -6, scale: 0.94 }
                }
                animate={{ opacity: 1, y: 0, rotate: -3, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: -16, rotate: -6, scale: 0.94 }
                }
                transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
                className="overflow-hidden rounded-xl bg-[#231B16] shadow-[0_24px_48px_rgba(23,18,15,0.22)]"
              >
                <img
                  src={activeMedia.leftImg}
                  alt={activeMedia.leftAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Floating Photo */}
          <div className="pointer-events-none hidden xl:block absolute top-1/2 right-0 z-20 w-44 -translate-y-1/2">
            <AnimatePresence mode="wait">
              <motion.div
                key={`right-${activeId}`}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: -20, rotate: 6, scale: 0.94 }
                }
                animate={{ opacity: 1, y: 0, rotate: 3, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: 16, rotate: 6, scale: 0.94 }
                }
                transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
                className="overflow-hidden rounded-xl bg-[#231B16] shadow-[0_24px_48px_rgba(23,18,15,0.22)]"
              >
                <img
                  src={activeMedia.rightImg}
                  alt={activeMedia.rightAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Service Rows */}
          <div ref={serviceListRef} className="mx-auto max-w-[780px] divide-y divide-[#1A1512]/12 border-y border-[#1A1512]/12">
            {showcaseServices.map((svc, idx) => {
              const isActive = activeId === svc.id;
              return (
                <div
                  key={svc.id}
                  data-center-active-id={svc.id}
                  onMouseEnter={() => setActiveId(svc.id)}
                  onFocus={() => setActiveId(svc.id)}
                  className="relative"
                >
                  {isActive && !prefersReducedMotion && (
                    <motion.div
                      layoutId="service-stage-bg"
                      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                      className="pointer-events-none absolute inset-0 bg-[#17120F]"
                    />
                  )}
                  {isActive && prefersReducedMotion && (
                    <div className="pointer-events-none absolute inset-0 bg-[#17120F]" />
                  )}

                  <Link
                    href={`/book?service=${svc.slug}`}
                    data-cursor-label="Book"
                    className={`relative z-10 flex flex-col gap-3 px-4 py-7 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${
                      isActive ? 'text-[#F5EFE6]' : 'text-[#1A1512]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? 'text-[#D98258]' : 'text-[#9E4B24]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-3xl">
                          {svc.name}
                        </h3>
                        <p
                          className={`mt-1 text-xs ${
                            isActive ? 'text-[#C2B8AE]' : 'text-[#62564E]'
                          }`}
                        >
                          {svc.category} · {svc.durationMinutes} min
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-5 pl-8 sm:pl-0">
                      <span className="font-mono text-sm font-medium tabular-nums">
                        {formatLkr(svc.priceLkr)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium tracking-wider uppercase ${
                          isActive ? 'text-[#D98258]' : 'text-[#62564E]'
                        }`}
                      >
                        <span>Book</span>
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
