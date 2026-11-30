'use client';

import { useEffect, useState } from 'react';

type RefLike = { current: HTMLElement | null };

/**
 * Highlights the item passing through the viewport's center band on mobile.
 * The last active item is intentionally retained after it leaves the band.
 */
export function useMobileCenterActive(
  containerRef: RefLike,
  resetKey?: string
): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const media = window.matchMedia('(max-width: 767px)');
    let observer: IntersectionObserver | null = null;

    const observeItems = () => {
      observer?.disconnect();

      const items = Array.from(
        container.querySelectorAll<HTMLElement>('[data-center-active-id]')
      );

      if (!media.matches) {
        setActiveId(null);
        return;
      }

      setActiveId(items[0]?.dataset.centerActiveId ?? null);

      observer = new IntersectionObserver(
        (entries) => {
          const centered = entries
            .filter((entry) => entry.isIntersecting)
            .map((entry) => entry.target as HTMLElement)
            .sort((a, b) => {
              const viewportCenter = window.innerHeight / 2;
              const aCenter = a.getBoundingClientRect().top + a.offsetHeight / 2;
              const bCenter = b.getBoundingClientRect().top + b.offsetHeight / 2;
              return Math.abs(aCenter - viewportCenter) - Math.abs(bCenter - viewportCenter);
            })[0];

          const nextId = centered?.dataset.centerActiveId;
          if (nextId) setActiveId(nextId);
        },
        {
          root: null,
          rootMargin: '-45% 0px -45% 0px',
          threshold: 0,
        }
      );

      items.forEach((item) => observer?.observe(item));
    };

    observeItems();
    media.addEventListener('change', observeItems);

    return () => {
      observer?.disconnect();
      media.removeEventListener('change', observeItems);
    };
  }, [containerRef, resetKey]);

  return activeId;
}
