'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { salonConfig } from '@/data/siteConfig';
import { useBag } from '@/context/BagContext';

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { totalCount, openDrawer } = useBag();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const darkHeader = isHome && !scrolled && !mobileMenuOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-16 transition-colors duration-300 ${
          darkHeader
            ? 'bg-[#17120F]/75 backdrop-blur-md border-b border-[#F5EFE6]/12 text-[#F5EFE6]'
            : 'bg-[#F7F3EC]/95 backdrop-blur-md border-b border-[#1A1512]/10 text-[#1A1512]'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-[-0.02em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            {salonConfig.brandName}
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {salonConfig.navLinks.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? darkHeader
                        ? 'text-[#F5EFE6]'
                        : 'text-[#1A1512]'
                      : darkHeader
                        ? 'text-[#C2B8AE] hover:text-[#F5EFE6]'
                        : 'text-[#62564E] hover:text-[#1A1512]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] bg-[#B85D32]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Primary Book Appointment Action (+ Bag trigger when active or on Shop) */}
          <div className="flex items-center gap-3 shrink-0">
            {(totalCount > 0 || pathname === '/shop') && (
              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Open grooming bag with ${totalCount} ${
                  totalCount === 1 ? 'item' : 'items'
                }`}
                className={`relative inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  darkHeader
                    ? 'border-[#F5EFE6]/25 text-[#F5EFE6] hover:border-[#F5EFE6]'
                    : 'border-[#1A1512]/20 text-[#1A1512] hover:border-[#1A1512]'
                }`}
              >
                <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Bag</span>
                <motion.span
                  key={totalCount}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { scale: 1.3, color: '#D98258' }
                  }
                  animate={{ scale: 1, color: 'currentColor' }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="inline-block font-mono tabular-nums"
                >
                  ({totalCount})
                </motion.span>
              </button>
            )}

            <Link
              href="/book"
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#B85D32] px-4 py-2 text-xs font-medium tracking-wide text-[#F5EFE6] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#9E4B24] active:scale-[0.985]"
            >
              Book Appointment
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border md:hidden cursor-pointer transition-colors ${
                darkHeader
                  ? 'border-[#F5EFE6]/25 text-[#F5EFE6] hover:bg-[#F5EFE6]/10'
                  : 'border-[#1A1512]/15 text-[#1A1512] hover:bg-[#1A1512]/5'
              }`}
            >
              {mobileMenuOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-30 flex flex-col justify-between overflow-y-auto bg-[#F7F3EC] px-6 py-8 text-[#1A1512] md:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col divide-y divide-[#1A1512]/10">
              {salonConfig.navLinks.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[52px] items-center justify-between text-lg font-medium transition-colors ${
                      isActive ? 'text-[#B85D32]' : 'text-[#1A1512]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-medium tracking-wider uppercase text-[#B85D32]">
                        Current
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 space-y-5 border-t border-[#1A1512]/12 pt-6">
              <Link
                href="/book"
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#B85D32] px-6 py-3 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[#9E4B24]"
              >
                Book Appointment
              </Link>
              <div className="text-xs leading-relaxed text-[#62564E]">
                <p className="font-medium text-[#1A1512]">{salonConfig.neighborhood}</p>
                <p className="mt-1">
                  {salonConfig.addressLines[0]} ·{' '}
                  <a href={salonConfig.phoneHref} className="underline underline-offset-2">
                    {salonConfig.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
