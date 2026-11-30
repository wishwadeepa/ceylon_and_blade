import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { HeroSection } from '@/components/HeroSection';
import { SectionHeading } from '@/components/SectionHeading';
import { RevealBlock } from '@/components/RevealBlock';
import { ActionButton } from '@/components/ActionButton';
import { ProductCard } from '@/components/ProductCard';
import { KineticScrollTrack } from '@/components/KineticScrollTrack';
import { ScrollEthosSection } from '@/components/ScrollEthosSection';
import { KineticBanner } from '@/components/KineticBanner';
import { BarberDeckShowcase } from '@/components/BarberDeckShowcase';
import { ServicesHoverStage } from '@/components/ServicesHoverStage';
import { RitualCardFan } from '@/components/RitualCardFan';
import { ColomboNotesSection } from '@/components/ColomboNotesSection';
import { ExpandingCraftStrip } from '@/components/ExpandingCraftStrip';
import { StudioSeal } from '@/components/StudioSeal';
import { ParallaxFrame, ScrollRule } from '@/components/MotionPrimitives';
import { editorialImages, salonConfig } from '@/data/siteConfig';
import { productsData } from '@/data/products';

export default function HomePage() {
  const featuredProducts = productsData.slice(0, 3);

  return (
    <>
      {/* 1. Full-Bleed Multi-Plane Parallax Hero (Clippers + C & B Layers) */}
      <HeroSection />

      {/* 2. Dual Opposing Scroll-Scrubbed Craft Tracks */}
      <KineticScrollTrack />

      {/* 3. Studio Intro & Parallax Daylight Interior */}
      <section id="studio-intro" className="bg-[#17120F] py-20 text-[#F5EFE6] lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-6">
              <SectionHeading
                tone="dark"
                kicker="Our Ethos"
                title="Calm, disciplined grooming on Ward Place."
                description="Ceylon & Blade was built as an antidote to rushed walk-in parlours. Every appointment begins with a considered consultation, calibrated to Colombo's coastal climate and your natural hair texture."
              />
              <ScrollRule tone="dark" className="mt-8" />
              <div className="flex items-center justify-between gap-6 pt-7">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="font-mono text-2xl font-medium tabular-nums text-[#F5EFE6]">
                      45–85m
                    </p>
                    <p className="mt-1 text-xs text-[#C2B8AE]">
                      Unhurried chair sessions
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-medium tabular-nums text-[#F5EFE6]">
                      3 Chairs
                    </p>
                    <p className="mt-1 text-xs text-[#C2B8AE]">
                      By appointment · Colombo 07
                    </p>
                  </div>
                </div>
                <StudioSeal tone="dark" className="hidden shrink-0 sm:inline-flex" />
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ActionButton href="/about" variant="outline-ivory" withArrow>
                  Read Our Story
                </ActionButton>
                <ActionButton href="/book" variant="copper" withArrow>
                  Book Appointment
                </ActionButton>
              </div>
            </RevealBlock>

            <div className="lg:col-span-6">
              <ParallaxFrame
                src={editorialImages.studioInterior.src}
                alt={editorialImages.studioInterior.alt}
                aspectRatioClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Scroll-Scrubbed Illuminating Values + Floating Thumbnails */}
      <ScrollEthosSection />

      {/* 5. Giant Horizontal Scroll Banner + Interactive Fanned Barber Deck */}
      <KineticBanner text="MEET THE BARBERS · COLOMBO 07 · " />
      <section className="bg-[#F7F3EC] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              kicker="The Craftsmen"
              title="Three chairs, three disciplines."
              description="Hover to inspect each barber's craft focus, or book directly with your preferred chair."
            />
            <div className="shrink-0">
              <ActionButton href="/barbers" variant="outline-dark" withArrow>
                Full Barber Spotlights
              </ActionButton>
            </div>
          </div>
          <BarberDeckShowcase />
        </div>
      </section>

      {/* 6. Interactive Services Stage with Floating Hover Photos */}
      <ServicesHoverStage />

      {/* 7. 4-Card Fan & Flip Reveal ("Your Craft, Our Tradition") */}
      <RitualCardFan />

      {/* 8. Drifting Client Notes + Split FAQ Accordion */}
      <ColomboNotesSection />

      {/* 9. 6-Strip Expanding Craft Gallery */}
      <ExpandingCraftStrip />

      {/* 10. Grooming Apothecary Preview (Soft Paper) */}
      <section className="bg-[#EDE6DA] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <SectionHeading
              kicker="Apothecary"
              title="Small-batch daily essentials."
              description="Formulated in limited runs for warm tropical climates. Reserve items in your bag for studio pickup."
            />
            <div className="shrink-0">
              <ActionButton href="/shop" variant="espresso" withArrow>
                Explore Shop
              </ActionButton>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
            {featuredProducts.map((product, idx) => (
              <RevealBlock key={product.id} delay={idx * 0.08}>
                <ProductCard product={product} showFullDescription={false} />
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Location, Opening Hours & Final Booking CTA */}
      <section className="bg-[#F7F3EC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <RevealBlock className="grid grid-cols-1 gap-10 rounded-xl border border-[#1A1512]/15 bg-[#EDE6DA]/45 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                kicker={salonConfig.cityLabel}
                title="Visit us in Cinnamon Gardens."
                description="Quiet street-level studio on Ward Place with dedicated client parking and fresh filter coffee on arrival."
              />
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <ActionButton href="/book" variant="copper" size="lg" withArrow>
                  Book Appointment
                </ActionButton>
                <ActionButton href="/contact" variant="outline-dark" size="lg">
                  Directions &amp; Contact
                </ActionButton>
              </div>
            </div>

            <div className="space-y-6 border-t border-[#1A1512]/12 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4B24]" />
                <div className="text-sm">
                  <p className="font-medium text-[#1A1512]">Address</p>
                  <p className="mt-1 text-[#62564E]">
                    {salonConfig.addressLines.join(', ')}
                  </p>
                  <a
                    href={salonConfig.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#9E4B24] underline underline-offset-4 hover:text-[#1A1512]"
                  >
                    <span>Open Map Coordinates</span>
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4B24]" />
                <div className="w-full text-sm">
                  <p className="font-medium text-[#1A1512]">Opening Hours</p>
                  <dl className="mt-2 space-y-1.5 text-xs">
                    {salonConfig.openingHours.map((row) => (
                      <div key={row.days} className="flex justify-between gap-4">
                        <dt className="text-[#62564E]">{row.days}</dt>
                        <dd className="font-mono tabular-nums text-[#1A1512]">
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4B24]" />
                <div className="text-sm">
                  <p className="font-medium text-[#1A1512]">Desk &amp; WhatsApp</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <Link
                      href={salonConfig.phoneHref}
                      className="font-mono text-xs tabular-nums text-[#62564E] underline underline-offset-4 hover:text-[#1A1512]"
                    >
                      {salonConfig.phoneDisplay}
                    </Link>
                    <a
                      href={salonConfig.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#9E4B24] underline underline-offset-4 hover:text-[#1A1512]"
                    >
                      WhatsApp Concierge
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
