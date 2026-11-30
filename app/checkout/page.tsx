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
      <KineticBanner text="YOUR ORDER, CONSIDERED · COLOMBO 07 · WARD PLACE · " />

      <section className="border-b border-[#1A1512]/12 py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            as="h1"
            title="Shop Checkout."
            description="Choose payment and delivery options below. Your total updates before you place the order."
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <CheckoutForm />
        </div>
      </section>
    </div>
  );
}
