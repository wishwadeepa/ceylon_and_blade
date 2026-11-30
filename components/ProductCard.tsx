'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Plus, Scissors } from 'lucide-react';
import type { ProductItem } from '@/data/types';
import { formatLkr } from '@/data/siteConfig';
import { useBag } from '@/context/BagContext';

interface ProductCardProps {
  product: ProductItem;
  showFullDescription?: boolean;
  scrollActive?: boolean;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ProductCard({
  product,
  showFullDescription = true,
  scrollActive = false,
}: ProductCardProps) {
  const { addItem, openDrawer } = useBag();
  const [justAdded, setJustAdded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isEngaged = hovered || scrollActive;

  const handleAdd = () => {
    addItem(product.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <motion.article
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      animate={{ y: !prefersReducedMotion && isEngaged ? -4 : 0 }}
      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
      className="group relative flex h-full flex-col justify-between border-b border-[#1A1512]/12 pb-7 will-change-transform"
    >
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ scaleX: isEngaged ? 1 : 0 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
          className="pointer-events-none absolute right-0 -bottom-px left-0 h-px origin-left bg-[#B85D32]"
        />
      )}

      <div>
        <motion.div
          data-cursor-label="Shop"
          initial={
            prefersReducedMotion
              ? false
              : { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.7 }
          }
          whileInView={
            prefersReducedMotion
              ? undefined
              : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
          }
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#231B16]"
        >
          {!imgError ? (
            <motion.img
              src={product.imageUrl}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: isEngaged ? 1.045 : 1 }
              }
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="h-full w-full object-cover will-change-transform"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#231B16] to-[#17120F] p-6 text-center text-[#C2B8AE]">
              <Scissors aria-hidden="true" className="h-6 w-6 text-[#D98258]" />
              <span className="max-w-xs text-xs leading-relaxed">
                {product.imageAlt}
              </span>
            </div>
          )}
        </motion.div>

        <div className="mt-5">
          <p className="text-xs text-[#62564E]">
            {product.category} · {product.volumeLabel}
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#1A1512]">
              {product.name}
            </h3>
            <span className="font-mono text-sm font-medium tabular-nums whitespace-nowrap text-[#1A1512]">
              {formatLkr(product.priceLkr)}
            </span>
          </div>

          {showFullDescription && (
            <p className="mt-2.5 text-sm leading-relaxed text-[#62564E]">
              {product.description}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          className={`inline-flex min-h-[42px] items-center justify-center rounded-xl px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] cursor-pointer ${
            justAdded
              ? 'bg-[#231B16] text-[#F5EFE6]'
              : 'bg-[#17120F] text-[#F5EFE6] hover:bg-[#B85D32]'
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {justAdded ? (
              <motion.span
                key="added"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                className="inline-flex items-center gap-2"
              >
                <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#D98258]" />
                <span>Added to Bag</span>
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                className="inline-flex items-center gap-2"
              >
                <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Add to Bag</span>
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <AnimatePresence>
          {justAdded && (
            <motion.button
              type="button"
              onClick={openDrawer}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -6 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              className="text-xs font-medium text-[#9E4B24] underline underline-offset-4 hover:text-[#1A1512] cursor-pointer whitespace-nowrap"
            >
              View Bag
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
