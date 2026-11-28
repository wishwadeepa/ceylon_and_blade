import type { Metadata } from 'next';
import React from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import { ActionButton } from '@/components/ActionButton';
import { RevealBlock } from '@/components/RevealBlock';
import { ParallaxFrame, ScrollRule } from '@/components/MotionPrimitives';
import { editorialImages } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'About',
  description:
    'The story and philosophy of Ceylon & Blade, a quiet editorial barbershop in Colombo, Sri Lanka.',
};

const PILLARS = [
  {
    index: '01',
    title: 'Time as a Craft Material',
    copy: 'We book generous 45-to-85 minute windows so no haircut is ever rushed to clear a waiting bench. Every contour is checked under natural light.',
  },
  {
    index: '02',
    title: 'Tailored for Colombo Climate',
    copy: 'Tropical humidity changes how hair sits by midday. Our cutting structure and dry volcanic clay finishes are calibrated specifically for Sri Lankan air.',
  },
  {
    index: '03',
    title: 'Restrained Apothecary Goods',
    copy: 'Instead of overpowering colognes, we work with small-batch cedarwood, Ceylon cinnamon leaf, vetiver, and cold-pressed botanical oils.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F7F3EC] text-[#1A1512]">
      <section className="border-b border-[#1A1512]/12 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            as="h1"
            kicker="Our Story"
            title="Modern Colombo barbering, stripped of noise."
            description="Founded on Ward Place as a quiet, daylight-filled space where classic straight-razor discipline meets contemporary editorial tailoring."
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ParallaxFrame
                src={editorialImages.studioInterior.src}
                alt={editorialImages.studioInterior.alt}
                aspectRatioClass="aspect-[4/3]"
                priority
                caption="Studio interior at No. 42 Ward Place, Cinnamon Gardens."
              />
            </div>
            <RevealBlock className="space-y-5 text-[15px] leading-[1.7] text-[#62564E] lg:col-span-5">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1A1512]">
                Three chairs, natural walnut, and unhurried focus.
              </h2>
              <p>
                Ceylon &amp; Blade began with a simple frustration: men&rsquo;s grooming in Colombo was split between rushed express chains and loud, neon-lit parlours. We wanted a studio that felt closer to a bespoke tailor&rsquo;s fitting room.
              </p>
              <p>
                Here, steel shears and matte clippers sit beside warm travertine counters and steamed eucalyptus linen. Whether you stop in before a morning meeting or unwind with a full Ceylon Ritual on Saturday afternoon, the pace remains calm and deliberate.
              </p>
              <div className="pt-4">
                <ActionButton href="/book" variant="copper" size="lg" withArrow>
                  Book Appointment
                </ActionButton>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      <section className="bg-[#17120F] py-20 text-[#F5EFE6]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <RevealBlock>
            <SectionHeading
              tone="dark"
              kicker="Philosophy"
              title="Three principles guiding every appointment."
            />
          </RevealBlock>

          <ScrollRule tone="dark" className="mt-10" />

          <div className="grid grid-cols-1 gap-10 pt-10 md:grid-cols-3">
            {PILLARS.map((pillar, idx) => (
              <RevealBlock key={pillar.index} delay={idx * 0.06}>
                <span className="font-mono text-xs tabular-nums text-[#D98258]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.015em]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C2B8AE]">
                  {pillar.copy}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EDE6DA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ParallaxFrame
                src={editorialImages.apothecaryCollection.src}
                alt={editorialImages.apothecaryCollection.alt}
                aspectRatioClass="aspect-[4/3]"
              />
            </div>
            <RevealBlock className="lg:col-span-6">
              <SectionHeading
                kicker="Daily Care"
                title="Carry the studio ritual home."
                description="Every clay, beard oil, and comb we use behind the chair is bottled in small batches for home use."
              />
              <div className="mt-7 flex flex-wrap gap-4">
                <ActionButton href="/shop" variant="espresso" withArrow>
                  Browse Grooming Shop
                </ActionButton>
                <ActionButton href="/barbers" variant="outline-dark">
                  Meet the Barbers
                </ActionButton>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </div>
  );
}
