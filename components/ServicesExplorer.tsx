'use client';

import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { serviceCategories, servicesData } from '@/data/services';
import type { ServiceCategory } from '@/data/types';
import { ServiceRow } from './ServiceRow';
import { useMobileCenterActive } from './useMobileCenterActive';

type FilterValue = 'All' | ServiceCategory;

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ServicesExplorer() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('All');
  const serviceListRef = useRef<HTMLDivElement>(null);
  const mobileActiveId = useMobileCenterActive(serviceListRef, activeCategory);
  const prefersReducedMotion = useReducedMotion();
  const filters: FilterValue[] = ['All', ...serviceCategories];

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return servicesData;
    return servicesData.filter((svc) => svc.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      {/* Interactive Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter services by category"
        className="flex flex-wrap items-center gap-2 border-b border-[#1A1512]/12 pb-5"
      >
        {filters.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(category)}
              className={`relative min-h-[42px] px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isSelected ? 'text-[#F5EFE6]' : 'text-[#62564E] hover:text-[#1A1512]'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="services-filter-tab"
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-xl bg-[#17120F]"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Service Ledger Rows */}
      <div ref={serviceListRef} className="mt-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              data-center-active-id={service.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{
                duration: 0.24,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.03, 0.15),
                ease: EASE_EDITORIAL,
              }}
            >
              <ServiceRow
                service={service}
                index={index}
                showCategory={activeCategory === 'All'}
                highlightOnHover
                scrollActive={mobileActiveId === service.id}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
