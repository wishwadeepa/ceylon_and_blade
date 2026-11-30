import React from 'react';
import Link from 'next/link';
import { salonConfig } from '@/data/siteConfig';
import { FooterWordmarkReveal } from './FooterWordmarkReveal';

export function SiteFooter() {
  return (
    <footer className="bg-[#17120F] text-[#F5EFE6] border-t border-[#F5EFE6]/10">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand & Studio Summary */}
          <div className="md:col-span-5">
            <p className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5EFE6]">
              {salonConfig.brandName}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#C2B8AE]">
              {salonConfig.tagline} Unhurried tailoring, steamed straight-razor shaves, and small-batch apothecary goods on Ward Place.
            </p>
            <div className="mt-6">
              <Link
                href="/book"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B85D32] px-5 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors duration-200 hover:bg-[#9E4B24]"
              >
                Book Appointment
              </Link>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-medium tracking-[0.16em] uppercase text-[#D98258]">
              Studio
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C2B8AE]">
              {salonConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 transition-colors hover:text-[#F5EFE6]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.16em] uppercase text-[#D98258]">
              Hours
            </h2>
            <dl className="mt-4 space-y-2 text-sm">
              {salonConfig.openingHours.map((row) => (
                <div
                  key={row.days}
                  className="flex items-baseline justify-between gap-4 border-b border-[#F5EFE6]/10 pb-2"
                >
                  <dt className="text-[#C2B8AE]">{row.days}</dt>
                  <dd
                    className={`font-mono text-xs tabular-nums ${
                      row.isClosed ? 'text-[#C2B8AE]/70' : 'text-[#F5EFE6]'
                    }`}
                  >
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Colombo Contact */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-medium tracking-[0.16em] uppercase text-[#D98258]">
              Colombo 07
            </h2>
            <address className="mt-4 not-italic text-sm leading-relaxed text-[#C2B8AE]">
              {salonConfig.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <a
                href={salonConfig.phoneHref}
                className="mt-3 block font-mono text-xs tabular-nums text-[#F5EFE6] hover:text-[#D98258]"
              >
                {salonConfig.phoneDisplay}
              </a>
              <a
                href={salonConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-block text-xs text-[#C2B8AE] underline underline-offset-4 hover:text-[#F5EFE6]"
              >
                WhatsApp Studio
              </a>
            </address>
          </div>
        </div>

        <FooterWordmarkReveal />

        <div className="mt-8 flex flex-col gap-3 border-t border-[#F5EFE6]/12 pt-6 text-xs text-[#C2B8AE]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {salonConfig.brandName} · {salonConfig.cityLabel}
          </p>
          <p>
            Fictional sample showcase · Prices in LKR · Frontend booking demonstration
          </p>
        </div>
      </div>
    </footer>
  );
}
