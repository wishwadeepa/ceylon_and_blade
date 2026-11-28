import type { Metadata } from 'next';
import React from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import { KineticBanner } from '@/components/KineticBanner';
import { CheckoutForm } from '@/components/CheckoutForm';

export const metadata: Metadata = {
  title: 'Checkout',
  description:
    'Complete your Ceylon & Blade apothecary order with card payment, Ward Place in-shop pickup, or cash on delivery.',
};

export default function CheckoutPage() {
  return (
    <div className="bg-[#F7F3EC] text-[#1A1512]">
      <KineticBanner text="APOTHECARY CHECKOUT · COLOMBO 07 · WARD PLACE · " />

      <section className="border-b border-[#1A1512]/12 py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            as="h1"
            kicker="Grooming Goods"
            title="Shop checkout."
            description="Choose card payment (3% processing fee), zero-fee in-shop pickup on Ward Place, or cash on delivery across Colombo."
          />
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <CheckoutForm />
        </div>
      </section>
    </div>
  );
}
