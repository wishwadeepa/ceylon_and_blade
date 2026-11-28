'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { productsData } from '@/data/products';
import type { ProductItem } from '@/data/types';

export interface BagLineItem {
  product: ProductItem;
  quantity: number;
}

interface BagContextValue {
  items: BagLineItem[];
  totalCount: number;
  subtotalLkr: number;
  isDrawerOpen: boolean;
  pickupReserved: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeItem: (productId: string) => void;
  clearBag: () => void;
  reserveForPickup: () => void;
}

const BagContext = createContext<BagContextValue | undefined>(undefined);

const BAG_STORAGE_KEY = 'ceylon-blade-bag-v1';

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [pickupReserved, setPickupReserved] = useState(false);

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, number>;
        if (parsed && typeof parsed === 'object') {
          setQuantities(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHasHydrated(true);
    }
  }, []);

  React.useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Ignore storage errors
    }
  }, [quantities, hasHydrated]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((productId: string) => {
    setPickupReserved(false);
    setQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  }, []);

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setPickupReserved(false);
    setQuantities((prev) => {
      const nextQty = (prev[productId] || 0) + delta;
      if (nextQty <= 0) {
        const clone = { ...prev };
        delete clone[productId];
        return clone;
      }
      return { ...prev, [productId]: nextQty };
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setPickupReserved(false);
    setQuantities((prev) => {
      const clone = { ...prev };
      delete clone[productId];
      return clone;
    });
  }, []);

  const clearBag = useCallback(() => {
    setQuantities({});
    setPickupReserved(false);
  }, []);

  const reserveForPickup = useCallback(() => {
    setPickupReserved(true);
  }, []);

  const items = useMemo<BagLineItem[]>(() => {
    return Object.entries(quantities)
      .map(([productId, quantity]) => {
        const product = productsData.find((p) => p.id === productId);
        if (!product || quantity <= 0) return null;
        return { product, quantity };
      })
      .filter((entry): entry is BagLineItem => entry !== null);
  }, [quantities]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalLkr = useMemo(
    () => items.reduce((sum, item) => sum + item.product.priceLkr * item.quantity, 0),
    [items]
  );

  const value = useMemo<BagContextValue>(
    () => ({
      items,
      totalCount,
      subtotalLkr,
      isDrawerOpen,
      pickupReserved,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      reserveForPickup,
    }),
    [
      items,
      totalCount,
      subtotalLkr,
      isDrawerOpen,
      pickupReserved,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      reserveForPickup,
    ]
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) {
    throw new Error('useBag must be used within a BagProvider');
  }
  return ctx;
}
