'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Scissors } from 'lucide-react';

interface EditorialMediaProps {
  src: string;
  alt: string;
  aspectRatioClass?: string;
  objectPosition?: string;
  className?: string;
  priority?: boolean;
  caption?: string;
}

export function EditorialMedia({
  src,
  alt,
  aspectRatioClass = 'aspect-[4/3]',
  objectPosition = 'center center',
  className = '',
  priority = false,
  caption,
}: EditorialMediaProps) {
  const [hasError, setHasError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <figure className={`relative ${className}`}>
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.85 }
        }
        whileInView={
          prefersReducedMotion
            ? undefined
            : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
        }
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        className={`relative w-full overflow-hidden rounded-xl bg-[#231B16] ${aspectRatioClass}`}
      >
        {!hasError ? (
          <motion.img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            initial={prefersReducedMotion ? false : { scale: 1.05 }}
            whileInView={prefersReducedMotion ? undefined : { scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ objectPosition }}
            className="h-full w-full object-cover will-change-transform"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#231B16] to-[#17120F] p-6 text-center text-[#C2B8AE]">
            <Scissors aria-hidden="true" className="h-6 w-6 text-[#D98258]" />
            <span className="max-w-xs text-xs leading-relaxed">{alt}</span>
          </div>
        )}
      </motion.div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#62564E]">{caption}</figcaption>
      )}
    </figure>
  );
}
