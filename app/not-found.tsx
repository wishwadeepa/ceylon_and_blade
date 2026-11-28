import React from 'react';
import { ActionButton } from '@/components/ActionButton';
import { SectionHeading } from '@/components/SectionHeading';

export default function NotFound() {
  return (
    <section className="bg-[#F7F3EC] py-28 text-[#1A1512]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          as="h1"
          kicker="404 · Page Not Found"
          title="This chair is unoccupied."
          description="The page you requested could not be found. Return to the Ceylon & Blade studio or schedule an appointment directly."
        />
        <div className="mt-8 flex flex-wrap gap-4">
          <ActionButton href="/" variant="espresso" withArrow>
            Return Home
          </ActionButton>
          <ActionButton href="/book" variant="copper" withArrow>
            Book Appointment
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
