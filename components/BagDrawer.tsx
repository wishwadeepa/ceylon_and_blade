'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useBag } from '@/context/BagContext';
import { formatLkr, salonConfig } from '@/data/siteConfig';

export function BagDrawer() {
  const prefersReducedMotion = useReducedMotion();
  const {
    items,
    totalCount,
    subtotalLkr,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearBag,
  } = useBag();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            aria-hidden="true"
            className="fixed inset-0 bg-[#17120F]/60 backdrop-blur-[2px]"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Grooming bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F3EC] text-[#1A1512] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1A1512]/12 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag aria-hidden="true" className="h-4 w-4 text-[#9E4B24]" />
                <h2 className="font-display text-lg font-semibold tracking-[-0.015em]">
                  Grooming Bag
                </h2>
                <span className="font-mono text-xs tabular-nums text-[#62564E]">
                  ({totalCount})
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close grooming bag"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#1A1512]/15 text-[#1A1512] hover:bg-[#1A1512]/5 cursor-pointer"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-lg font-medium text-[#1A1512]">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#62564E]">
                    Browse our small-batch clays, cedarwood beard oils, and carved horn combs.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#17120F] px-5 py-2.5 text-sm font-medium text-[#F5EFE6] hover:bg-[#B85D32] transition-colors"
                  >
                    Browse Apothecary
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#1A1512]/12">
                  <AnimatePresence initial={false}>
                    {items.map(({ product, quantity }, idx) => (
                      <motion.div
                        key={product.id}
                        layout={!prefersReducedMotion}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, height: 0, overflow: 'hidden' }
                        }
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className={`flex gap-4 ${idx === 0 ? 'pb-5' : 'py-5'}`}>
                          <img
                            src={product.imageUrl}
                            alt={product.imageAlt}
                            referrerPolicy="no-referrer"
                            className="h-20 w-24 shrink-0 rounded-xl bg-[#231B16] object-cover"
                          />
                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-display text-sm font-semibold text-[#1A1512]">
                                  {product.name}
                                </h3>
                                <button
                                  type="button"
                                  onClick={() => removeItem(product.id)}
                                  aria-label={`Remove ${product.name}`}
                                  className="p-1 text-[#62564E] hover:text-[#9E4B24] cursor-pointer"
                                >
                                  <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <p className="mt-0.5 text-xs text-[#62564E]">{product.volumeLabel}</p>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-lg border border-[#1A1512]/20">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(product.id, -1)}
                                  aria-label={`Decrease quantity of ${product.name}`}
                                  className="inline-flex h-8 w-8 items-center justify-center text-[#1A1512] hover:bg-[#EDE6DA] cursor-pointer"
                                >
                                  <Minus aria-hidden="true" className="h-3 w-3" />
                                </button>
                                <span className="w-8 text-center font-mono text-xs tabular-nums">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(product.id, 1)}
                                  aria-label={`Increase quantity of ${product.name}`}
                                  className="inline-flex h-8 w-8 items-center justify-center text-[#1A1512] hover:bg-[#EDE6DA] cursor-pointer"
                                >
                                  <Plus aria-hidden="true" className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="font-mono text-sm font-medium tabular-nums text-[#1A1512]">
                                {formatLkr(product.priceLkr * quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#1A1512]/12 bg-[#EDE6DA] px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#62564E]">Estimated Total</span>
                  <span className="font-mono text-lg font-semibold tabular-nums text-[#1A1512]">
                    {formatLkr(subtotalLkr)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#62564E]">
                  Choose Card Payment, In-Shop Pickup ({salonConfig.addressLines[0]}), or Cash on Delivery at checkout.
                </p>

                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#B85D32] px-5 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[#9E4B24]"
                  >
                    Proceed to Checkout
                  </Link>
                  <button
                    type="button"
                    onClick={clearBag}
                    className="text-xs font-medium text-[#62564E] underline underline-offset-4 hover:text-[#1A1512] py-1 cursor-pointer"
                  >
                    Clear Bag
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
