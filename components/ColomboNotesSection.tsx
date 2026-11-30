'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { SplitTextReveal } from './MotionPrimitives';
import { useMobileCenterActive } from './useMobileCenterActive';

const CLIENT_NOTES = [
  {
    id: 'note-1',
    quote:
      'Best tapered cut I have had in Colombo. Kasun actually listens to how your hair grows before picking up clippers.',
    author: 'Ravin S.',
    context: 'Tailored Cut · Cinnamon Gardens',
    rotate: -2,
    yRange: [40, -50] as [number, number],
  },
  {
    id: 'note-2',
    quote:
      'Quiet, zero rush, and the eucalyptus hot-towel shave feels restorative after a long week in traffic.',
    author: 'Malik A.',
    context: 'The Ceylon Ritual · Colombo 03',
    rotate: 1.8,
    yRange: [70, -70] as [number, number],
  },
  {
    id: 'note-3',
    quote:
      'Picked up the Volcanic Clay with my skin fade—holds matte through 32-degree humidity without feeling heavy.',
    author: 'Tharindu K.',
    context: 'Skin Fade & Apothecary · Colombo 07',
    rotate: -1.4,
    yRange: [90, -40] as [number, number],
  },
];

const FAQ_ITEMS = [
  {
    q: 'Do I need an appointment or can I walk in?',
    a: 'Appointments are strongly recommended to guarantee your preferred barber and full consultation window. Walk-ins are welcomed whenever a chair is open between bookings.',
  },
  {
    q: 'How long should I set aside for a haircut or ritual?',
    a: 'A tailored haircut takes 45–50 minutes, beard work takes 35–40 minutes, and The Ceylon Ritual runs 85 minutes.',
  },
  {
    q: 'Is there client parking at the Ward Place studio?',
    a: 'Yes—private courtyard parking is available directly off Ward Place for clients visiting the studio.',
  },
  {
    q: 'Are the booking flow and prices live?',
    a: 'This site is a frontend showcase for Ceylon & Blade with realistic sample LKR rates and a demo booking confirmation—no live reservations or payments are processed online.',
  },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ColomboNotesSection() {
  const notesRef = useRef<HTMLDivElement>(null);
  const mobileActiveId = useMobileCenterActive(notesRef);
  const prefersReducedMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const { scrollYProgress } = useScroll({
    target: notesRef,
    offset: ['start end', 'end start'],
  });

  const cardY0 = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : CLIENT_NOTES[0].yRange);
  const cardY1 = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : CLIENT_NOTES[1].yRange);
  const cardY2 = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : CLIENT_NOTES[2].yRange);
  const cardYs = [cardY0, cardY1, cardY2];

  return (
    <section className="overflow-hidden bg-[#EDE6DA] py-20 text-[#1A1512] lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Drifting Client Notes over Clean Editorial Header */}
        <div ref={notesRef} className="pb-20 border-b border-[#1A1512]/12">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9E4B24]">
                Colombo Regulars
              </p>
              <SplitTextReveal
                as="h2"
                lines={['Words from the chairs.']}
                className="mt-2 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold tracking-[-0.03em]"
              />
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#62564E]">
              Sample reflections from regular clients across Colombo 03 and Cinnamon Gardens.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLIENT_NOTES.map((note, idx) => (
              <motion.article
                key={note.id}
                data-center-active-id={note.id}
                style={{
                  y: cardYs[idx],
                  rotate: prefersReducedMotion || mobileActiveId === note.id ? 0 : note.rotate,
                }}
                animate={{
                  scale: !prefersReducedMotion && mobileActiveId === note.id ? 1.02 : 1,
                  borderColor:
                    mobileActiveId === note.id ? '#B85D32' : 'rgba(26, 21, 18, 0.15)',
                }}
                whileHover={prefersReducedMotion ? undefined : { rotate: 0, y: -4 }}
                transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                className="flex flex-col justify-between rounded-xl border border-[#1A1512]/15 bg-[#F7F3EC] p-6 shadow-sm will-change-transform"
              >
                <p className="text-sm leading-relaxed text-[#1A1512]">
                  &ldquo;{note.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-[#1A1512]/10 pt-3">
                  <p className="font-display text-sm font-semibold text-[#1A1512]">
                    {note.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#62564E]">{note.context}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Split FAQ Accordion ("Got a Question?") */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9E4B24]">
              Studio Guide
            </p>
            <SplitTextReveal
              as="h2"
              lines={['Got a', 'question?']}
              className="mt-3 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#9E4B24]"
            />
          </div>

          <div className="divide-y divide-[#1A1512]/12 border-y border-[#1A1512]/12 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="bg-[#F7F3EC]/70">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F7F3EC] cursor-pointer"
                  >
                    <span className="font-display text-base font-medium text-[#1A1512] sm:text-lg">
                      {item.q}
                    </span>
                    <span className="shrink-0 text-[#9E4B24]">
                      {isOpen ? (
                        <Minus aria-hidden="true" className="h-4 w-4" />
                      ) : (
                        <Plus aria-hidden="true" className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[#62564E]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
