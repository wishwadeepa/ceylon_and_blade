'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const STRIP_ITEMS = [
  {
    code: '001',
    title: 'Clipper & Taper',
    href: '/book?service=skin-fade-taper-finish',
    img: '/images/hero_barber_clippers_1795771806907.jpg',
    alt: 'Barber finishing tapered fade with clippers',
  },
  {
    code: '002',
    title: 'Ward Place Chairs',
    href: '/about',
    img: '/images/editorial_shop_interior_1795771806772.jpg',
    alt: 'Ceylon & Blade studio leather chair and walnut cabinetry',
  },
  {
    code: '003',
    title: 'Kasun Perera',
    href: '/book?barber=kasun-perera',
    img: '/images/barber_portrait_one_1795771807693.jpg',
    alt: 'Master barber Kasun Perera',
  },
  {
    code: '004',
    title: 'Dinesh Jayawardena',
    href: '/book?barber=dinesh-jayawardena',
    img: '/images/barber_portrait_two_1795771807956.jpg',
    alt: 'Senior fade specialist Dinesh Jayawardena',
  },
  {
    code: '005',
    title: 'Hot-Towel Shave',
    href: '/book?barber=roshan-wijesinghe',
    img: '/images/barber_portrait_three_1795771808569.jpg',
    alt: 'Shave artisan Roshan Wijesinghe',
  },
  {
    code: '006',
    title: 'Ceylon Apothecary',
    href: '/shop',
    img: '/images/grooming_apothecary_line_1795771808391.jpg',
    alt: 'Small-batch apothecary grooming products',
  },
];

export function ExpandingCraftStrip() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Selected Studio Craft"
      className="bg-[#17120F] py-16 text-[#F5EFE6] sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D98258]">
              Selected Craft
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-[clamp(1.65rem,3.2vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
              A haircut is carried long before it is explained.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#C2B8AE]">
            Hover or tap any panel to inspect the work behind our three Ward Place chairs.
          </p>
        </div>

        {/* Desktop Expanding Strips */}
        <div className="hidden h-[420px] gap-2 md:flex">
          {STRIP_ITEMS.map((item, idx) => {
            const isExpanded = activeIdx === idx;
            return (
              <motion.div
                key={item.code}
                layout={!prefersReducedMotion}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                animate={{ flex: isExpanded ? 3.4 : 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full overflow-hidden rounded-xl bg-[#231B16]"
              >
                <Link
                  href={item.href}
                  data-cursor-label="Open"
                  className="block h-full w-full focus-visible:outline-2 focus-visible:outline-[#B85D32]"
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`h-full w-full object-cover transition-all duration-500 ${
                      isExpanded ? 'scale-100 opacity-100' : 'scale-105 opacity-45 grayscale-[35%]'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#17120F]/92 via-[#17120F]/20 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                    <div>
                      <span className="font-mono text-[11px] tabular-nums text-[#D98258]">
                        {item.code}
                      </span>
                      {isExpanded && (
                        <motion.p
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-1 font-display text-lg font-semibold whitespace-nowrap text-[#F5EFE6]"
                        >
                          {item.title}
                        </motion.p>
                      )}
                    </div>
                    {isExpanded && (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#D98258]"
                      />
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Clean 2-Column Strip Grid */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {STRIP_ITEMS.map((item) => (
            <Link
              key={item.code}
              href={item.href}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-[#231B16]"
            >
              <img
                src={item.img}
                alt={item.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover opacity-85"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#17120F]/90 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <span className="font-mono text-[10px] tabular-nums text-[#D98258]">
                  {item.code}
                </span>
                <p className="mt-0.5 font-display text-sm font-semibold text-[#F5EFE6]">
                  {item.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
