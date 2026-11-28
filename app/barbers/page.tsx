import type { Metadata } from 'next';
import React from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import { ActionButton } from '@/components/ActionButton';
import { RevealBlock } from '@/components/RevealBlock';
import { KineticBanner } from '@/components/KineticBanner';
import { barbersData } from '@/data/barbers';

export const metadata: Metadata = {
  title: 'Barbers',
  description:
    'Meet the master barbers and shave specialists at Ceylon & Blade in Cinnamon Gardens, Colombo.',
};

const SPOTLIGHT_THEMES = [
  {
    bg: 'bg-[#17120F]',
    text: 'text-[#F5EFE6]',
    muted: 'text-[#C2B8AE]',
    accent: 'text-[#D98258]',
    nameGhost: 'text-[#F5EFE6]/10',
    btnVariant: 'copper' as const,
  },
  {
    bg: 'bg-[#6F3721]',
    text: 'text-[#F5EFE6]',
    muted: 'text-[#EFE4D8]',
    accent: 'text-[#F5EFE6]',
    nameGhost: 'text-[#F5EFE6]/12',
    btnVariant: 'espresso' as const,
  },
  {
    bg: 'bg-[#231B16]',
    text: 'text-[#F5EFE6]',
    muted: 'text-[#C2B8AE]',
    accent: 'text-[#D98258]',
    nameGhost: 'text-[#F5EFE6]/10',
    btnVariant: 'copper' as const,
  },
];

export default function BarbersPage() {
  return (
    <div className="bg-[#F7F3EC] text-[#1A1512]">
      <section className="border-b border-[#1A1512]/12 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              as="h1"
              kicker="The Hands Behind The Chairs"
              title="Meet the barbers."
              description="Three dedicated Sri Lankan barbers with decades of combined craft in scissor tailoring, skin fades, and straight-razor discipline."
            />
            <div className="shrink-0">
              <ActionButton href="/book" variant="copper" size="lg" withArrow>
                Book Any Available Barber
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      <KineticBanner text="MEET THE BARBERS · COLOMBO 07 · " />

      {/* Alternating Full-Width Editorial Barber Spotlights (Sonder-Inspired) */}
      <div>
        {barbersData.map((barber, idx) => {
          const theme = SPOTLIGHT_THEMES[idx % SPOTLIGHT_THEMES.length];
          return (
            <section key={barber.id} className={`${theme.bg} ${theme.text} py-20 lg:py-24`}>
              <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-current/15 pb-4 text-xs tracking-[0.16em] uppercase">
                  <span className={theme.accent}>{barber.role}</span>
                  <span className="font-mono tabular-nums">
                    {barber.specialties.join(' · ')}
                  </span>
                </div>

                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  {/* Bio Left */}
                  <RevealBlock className="order-2 space-y-4 lg:order-1 lg:col-span-4">
                    <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                      {barber.name}
                    </h2>
                    <p className={`text-sm leading-relaxed ${theme.muted}`}>
                      {barber.bio}
                    </p>
                    <p className="font-mono text-xs tabular-nums opacity-80">
                      Experience · {barber.experienceYears} years
                    </p>
                  </RevealBlock>

                  {/* Centered Portrait */}
                  <RevealBlock
                    delay={0.08}
                    className="order-1 lg:order-2 lg:col-span-4"
                  >
                    <div className="mx-auto aspect-[3/4] max-w-sm overflow-hidden bg-[#17120F] shadow-2xl">
                      <img
                        src={barber.portraitUrl}
                        alt={barber.portraitAlt}
                        referrerPolicy="no-referrer"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </RevealBlock>

                  {/* Right Booking Action & Craft Focus */}
                  <RevealBlock
                    delay={0.14}
                    className="order-3 flex flex-col items-start gap-6 lg:col-span-4 lg:items-end lg:text-right"
                  >
                    <p className={`text-sm leading-relaxed ${theme.muted} lg:max-w-xs`}>
                      Specializing in {barber.specialties.join(', ').toLowerCase()} inside our quiet Ward Place studio.
                    </p>
                    <ActionButton
                      href={`/book?barber=${barber.slug}`}
                      variant={theme.btnVariant}
                      size="lg"
                      withArrow
                    >
                      Book with {barber.firstName}
                    </ActionButton>
                  </RevealBlock>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
