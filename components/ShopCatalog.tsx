'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { productCategories, productsData } from '@/data/products';
import type { ProductCategory } from '@/data/types';
import { useBag } from '@/context/BagContext';
import { formatLkr } from '@/data/siteConfig';
import { ProductCard } from './ProductCard';
import { useMobileCenterActive } from './useMobileCenterActive';

type FilterValue = 'All' | ProductCategory;

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ShopCatalog() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('All');
  const productGridRef = useRef<HTMLDivElement>(null);
  const mobileActiveId = useMobileCenterActive(productGridRef, activeCategory);
  const prefersReducedMotion = useReducedMotion();
  const { totalCount, subtotalLkr, openDrawer } = useBag();
  const filters: FilterValue[] = ['All', ...productCategories];

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return productsData;
    return productsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      {/* Filter Bar + Bag Summary Trigger */}
      <div className="flex flex-col gap-4 border-b border-[#1A1512]/12 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter grooming products by category"
          className="flex flex-wrap items-center gap-2"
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
                    layoutId="shop-filter-tab"
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 rounded-xl bg-[#17120F]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex min-h-[42px] items-center justify-between gap-4 rounded-xl border border-[#1A1512]/20 bg-[#EDE6DA] px-4 py-2 text-xs font-medium text-[#1A1512] hover:border-[#B85D32] transition-colors cursor-pointer sm:justify-center"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5 text-[#9E4B24]" />
              <span>Open Bag ({totalCount})</span>
            </span>
            {totalCount > 0 && (
              <span className="font-mono tabular-nums text-[#9E4B24]">
                {formatLkr(subtotalLkr)}
              </span>
            )}
          </button>

          <AnimatePresence>
            {totalCount > 0 && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              >
                <Link
                  href="/checkout"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#B85D32] px-4 py-2 text-xs font-medium text-[#F5EFE6] transition-colors hover:bg-[#9E4B24]"
                >
                  <span>Checkout</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Product Grid */}
      <div ref={productGridRef} className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              data-center-active-id={product.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.25,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.03, 0.14),
                ease: EASE_EDITORIAL,
              }}
            >
              <ProductCard product={product} scrollActive={mobileActiveId === product.id} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
