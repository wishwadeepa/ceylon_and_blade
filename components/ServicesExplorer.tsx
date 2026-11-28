'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { serviceCategories, servicesData } from '@/data/services';
import type { ServiceCategory } from '@/data/types';
import { ServiceRow } from './ServiceRow';

type FilterValue = 'All' | ServiceCategory;

export function ServicesExplorer() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('All');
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
                  className="absolute inset-0 rounded-sm bg-[#17120F]"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Service Ledger Rows */}
      <div className="mt-2">
        {filteredServices.map((service, index) => (
          <ServiceRow
            key={service.id}
            service={service}
            index={index}
            showCategory={activeCategory === 'All'}
          />
        ))}
      </div>
    </div>
  );
}
