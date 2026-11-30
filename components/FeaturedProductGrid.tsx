'use client';

import React, { useRef } from 'react';
import type { ProductItem } from '@/data/types';
import { ProductCard } from './ProductCard';
import { RevealBlock } from './RevealBlock';
import { useMobileCenterActive } from './useMobileCenterActive';

export function FeaturedProductGrid({ products }: { products: ProductItem[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const mobileActiveId = useMobileCenterActive(gridRef);

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3"
    >
      {products.map((product, index) => (
        <div key={product.id} data-center-active-id={product.id}>
          <RevealBlock delay={index * 0.08}>
            <ProductCard
              product={product}
              showFullDescription={false}
              scrollActive={mobileActiveId === product.id}
            />
          </RevealBlock>
        </div>
      ))}
    </div>
  );
}
