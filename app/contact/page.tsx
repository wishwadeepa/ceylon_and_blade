import type { Metadata } from 'next';
import React from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { ActionButton } from '@/components/ActionButton';
import { RevealBlock } from '@/components/RevealBlock';
import { salonConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Location, opening hours, phone, and WhatsApp details for Ceylon & Blade at Ward Place, Colombo 07.',
};

export default function ContactPage() {
  return (
    <div className="bg-[#F7F3EC] text-[#1A1512]">
      <section className="border-b border-[#1A1512]/12 py-12 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              as="h1"
              title="Let's get to know."
              description="Visit or reach us on a quiet tree-lined stretch of Ward Place in Cinnamon Gardens, Colombo 07. Studio channels and opening hours are below."
            />
            <div className="shrink-0">
              <ActionButton href="/book" variant="copper" size="lg" withArrow>
                Book Appointment
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Channels & Hours */}
            <RevealBlock className="space-y-10 lg:col-span-5">
              <div className="space-y-6 border-b border-[#1A1512]/12 pb-8">
                <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E4B24]">
                  Direct Channels
                </h2>

                <a
                  href={salonConfig.phoneHref}
                  className="flex min-h-[48px] items-start gap-3.5 rounded-xl border border-[#1A1512]/15 p-4 transition-colors hover:border-[#B85D32] hover:bg-[#EDE6DA]/60"
                >
                  <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4B24]" />
                  <div>
                    <p className="text-xs text-[#62564E]">Studio Desk</p>
                    <p className="mt-0.5 font-mono text-sm font-medium tabular-nums text-[#1A1512]">
                      {salonConfig.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={salonConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-start justify-between gap-3.5 rounded-xl border border-[#1A1512]/15 p-4 transition-colors hover:border-[#B85D32] hover:bg-[#EDE6DA]/60"
                >
                  <div className="flex items-start gap-3.5">
                    <MessageCircle
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4B24]"
                    />
                    <div>
                      <p className="text-xs text-[#62564E]">WhatsApp Inquiries</p>
                      <p className="mt-0.5 font-mono text-sm font-medium tabular-nums text-[#1A1512]">
                        {salonConfig.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#62564E]" />
                </a>

                <a
                  href={salonConfig.emailHref}
                  className="flex min-h-[48px] items-start gap-3.5 rounded-xl border border-[#1A1512]/15 p-4 transition-colors hover:border-[#B85D32] hover:bg-[#EDE6DA]/60"
                >
                  <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4B24]" />
                  <div>
                    <p className="text-xs text-[#62564E]">Email</p>
                    <p className="mt-0.5 text-sm font-medium text-[#1A1512]">
                      {salonConfig.email}
                    </p>
                  </div>
                </a>
              </div>

              <div>
                <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E4B24]">
                  Opening Hours
                </h2>
                <dl className="mt-4 space-y-3 text-sm">
                  {salonConfig.openingHours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-baseline justify-between border-b border-[#1A1512]/10 pb-2.5"
                    >
                      <dt className="text-[#62564E]">{row.days}</dt>
                      <dd
                        className={`font-mono text-xs tabular-nums ${
                          row.isClosed ? 'text-[#9E4B24] font-medium' : 'text-[#1A1512]'
                        }`}
                      >
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </RevealBlock>

            {/* Studio Location & Architectural Map Placeholder */}
            <RevealBlock delay={0.08} className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-xl border border-[#1A1512]/15 bg-[#17120F] p-8 text-[#F5EFE6] sm:p-10">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#F5EFE6]/14 pb-5">
                    <div className="flex items-center gap-2.5">
                      <MapPin aria-hidden="true" className="h-4 w-4 text-[#D98258]" />
                      <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#D98258]">
                        Colombo 07 · Map Reference
                      </span>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#C2B8AE]">
                      {salonConfig.coordinatesLabel}
                    </span>
                  </div>

                  {/* Clean Architectural Street Grid Graphic (SVG Placeholder — No Live Map API) */}
                  <div
                    aria-hidden="true"
                    className="relative my-8 flex h-64 items-center justify-center overflow-hidden rounded-lg border border-[#F5EFE6]/14 bg-[#231B16]"
                  >
                    <svg
                      viewBox="0 0 600 280"
                      className="h-full w-full opacity-55"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M0 90 H600 M0 175 H600 M120 0 V280 M310 0 V280 M475 0 V280" stroke="#F5EFE6" strokeOpacity="0.16" strokeWidth="1" />
                      <path d="M40 240 L560 55" stroke="#D98258" strokeOpacity="0.45" strokeWidth="2.5" />
                      <circle cx="310" cy="146" r="24" stroke="#D98258" strokeWidth="1.5" />
                      <circle cx="310" cy="146" r="6" fill="#B85D32" />
                    </svg>
                    <div className="absolute bottom-4 left-4 rounded-lg bg-[#17120F]/90 px-3.5 py-2 text-xs text-[#F5EFE6] border border-[#F5EFE6]/14">
                      Ward Place · Near Viharamahadevi Park
                    </div>
                  </div>

                  <address className="not-italic">
                    <p className="font-display text-xl font-semibold">
                      {salonConfig.brandName} Studio
                    </p>
                    <p className="mt-2 text-sm text-[#C2B8AE]">
                      {salonConfig.addressLines.join(' · ')}
                    </p>
                    <p className="mt-2 text-xs text-[#C2B8AE]/80">
                      Private courtyard parking available off Ward Place. Please arrive 5 minutes prior to your scheduled chair time.
                    </p>
                  </address>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#F5EFE6]/14 pt-6">
                  <a
                    href={salonConfig.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F5EFE6]/30 px-5 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:border-[#F5EFE6] hover:bg-[#F5EFE6]/10"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                  <ActionButton href="/book" variant="copper" size="md" withArrow>
                    Book Appointment
                  </ActionButton>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </div>
  );
}
