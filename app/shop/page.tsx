import type { Metadata } from 'next';
import React from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import { ActionButton } from '@/components/ActionButton';
import { ShopCatalog } from '@/components/ShopCatalog';

export const metadata: Metadata = {
  title: 'Shop',
  description:
    'Small-batch grooming clay, Kandy cedarwood beard oil, sea salt tonic, and hand-carved horn combs in LKR.',
};

export default function ShopPage() {
  return (
    <div className="bg-[#F7F3EC] text-[#1A1512]">
      <section className="border-b border-[#1A1512]/12 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              as="h1"
              kicker="Apothecary Showcase"
              title="Small-batch grooming goods."
              description="Formulated for daily use in Sri Lanka's coastal climate. Add items to your bag and check out with card payment, in-shop pickup, or cash on delivery."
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
          <ShopCatalog />
        </div>
      </section>
    </div>
  );
}
