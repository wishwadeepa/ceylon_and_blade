import type { Metadata } from 'next';
import React from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import { ActionButton } from '@/components/ActionButton';
import { ServicesExplorer } from '@/components/ServicesExplorer';
import { RevealBlock } from '@/components/RevealBlock';

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description:
    'Haircuts, skin fades, hot-towel straight-razor shaves, and grooming rituals priced in LKR at Ceylon & Blade Colombo.',
};

export default function ServicesPage() {
  return (
    <div className="bg-[#F7F3EC] text-[#1A1512]">
      <section className="border-b border-[#1A1512]/12 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              as="h1"
              kicker="Services & Rates"
              title="Precision barbering, unhurried by design."
              description="Every service includes a tailored consultation, wash or steamed towel refresh, and lightweight matte finish. Sample pricing shown in Sri Lankan Rupees (LKR)."
            />
            <div className="shrink-0">
              <ActionButton href="/book" variant="copper" size="lg" withArrow>
                Book Appointment
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <ServicesExplorer />
        </div>
      </section>

      <section className="bg-[#17120F] py-16 text-[#F5EFE6] sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <RevealBlock className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D98258]">
                Not sure which service to choose?
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                Combine multiple treatments in one chair session.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C2B8AE]">
                Select multiple services in our booking flow to automatically calculate your total chair duration and combined LKR estimate.
              </p>
            </div>
            <div className="shrink-0">
              <ActionButton href="/book" variant="copper" size="lg" withArrow>
                Start Multi-Service Booking
              </ActionButton>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
