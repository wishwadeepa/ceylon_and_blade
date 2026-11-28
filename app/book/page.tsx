import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import { BookingWizard } from '@/components/BookingWizard';
import { KineticBanner } from '@/components/KineticBanner';

export const metadata: Metadata = {
  title: 'Book Appointment',
  description:
    'Frontend booking flow for Ceylon & Blade Colombo. Choose services, barber, date, and sample chair time.',
};

function BookingFallback() {
  return (
    <div className="border border-[#1A1512]/12 bg-[#EDE6DA]/60 p-8 text-sm text-[#62564E]">
      Loading appointment configurator…
    </div>
  );
}

export default function BookPage() {
  return (
    <div className="bg-[#F7F3EC] text-[#1A1512]">
      <KineticBanner text="BOOK A SESSION · COLOMBO 07 · WARD PLACE · " />

      <section className="border-b border-[#1A1512]/12 py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            as="h1"
            kicker="Reserve Your Chair"
            title="Book an appointment."
            description="Select your services, preferred barber, date, and time below. No account required—this interactive flow ends with a demo confirmation."
          />
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Suspense fallback={<BookingFallback />}>
            <BookingWizard />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
