'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Scissors,
  User,
} from 'lucide-react';
import { servicesData, serviceCategories } from '@/data/services';
import { barbersData } from '@/data/barbers';
import {
  formatTimeRangeEnd,
  getSampleTimeSlots,
  getUpcomingDateOptions,
} from '@/data/bookingSlots';
import { formatLkr, salonConfig } from '@/data/siteConfig';

type StepNumber = 1 | 2 | 3 | 4 | 5;

interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  notes: string;
}

interface FieldErrors {
  services?: string;
  barber?: string;
  date?: string;
  time?: string;
  name?: string;
  phone?: string;
  email?: string;
}

const STEP_LABELS: Array<{ step: StepNumber; label: string }> = [
  { step: 1, label: 'Services' },
  { step: 2, label: 'Barber' },
  { step: 3, label: 'Date & Time' },
  { step: 4, label: 'Details' },
  { step: 5, label: 'Confirm' },
];

export function BookingWizard() {
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState<StepNumber>(1);
  const [maxReachedStep, setMaxReachedStep] = useState<StepNumber>(1);

  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [selectedBarberId, setSelectedBarberId] = useState<string>('any');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [confirmationRef, setConfirmationRef] = useState('');

  // Hydrate initial selections from URL params (?service=...&barber=...)
  useEffect(() => {
    const serviceSlug = searchParams.get('service');
    const barberSlug = searchParams.get('barber');

    if (serviceSlug) {
      const matchedService = servicesData.find(
        (s) => s.slug === serviceSlug || s.id === serviceSlug
      );
      if (matchedService) {
        setSelectedServiceIds((prev) =>
          prev.includes(matchedService.id) ? prev : [...prev, matchedService.id]
        );
      }
    }

    if (barberSlug) {
      const matchedBarber = barbersData.find(
        (b) => b.slug === barberSlug || b.id === barberSlug
      );
      if (matchedBarber) {
        setSelectedBarberId(matchedBarber.id);
      }
    }
  }, [searchParams]);

  const selectedServices = useMemo(
    () => servicesData.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const totalDuration = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0),
    [selectedServices]
  );

  const totalPriceLkr = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.priceLkr, 0),
    [selectedServices]
  );

  const selectedBarber = useMemo(
    () => barbersData.find((b) => b.id === selectedBarberId) ?? null,
    [selectedBarberId]
  );

  const effectiveDuration = Math.max(totalDuration, 20);

  const dateOptions = useMemo(
    () => getUpcomingDateOptions(selectedBarber, 14),
    [selectedBarber]
  );

  const dateOpenCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const d of dateOptions) {
      if (d.isClosedDay || !d.hasBarberAvailability) {
        counts[d.isoDate] = 0;
      } else {
        counts[d.isoDate] = getSampleTimeSlots(
          d.isoDate,
          selectedBarberId,
          effectiveDuration
        ).length;
      }
    }
    return counts;
  }, [dateOptions, selectedBarberId, effectiveDuration]);

  // Clear selected date/time if changing barber or services leaves no fitting window on that date
  useEffect(() => {
    if (!selectedDate) return;
    const match = dateOptions.find((d) => d.isoDate === selectedDate);
    const openCount = dateOpenCounts[selectedDate] ?? 0;
    if (!match || match.isClosedDay || !match.hasBarberAvailability || openCount === 0) {
      setSelectedDate('');
      setSelectedTime('');
    }
  }, [dateOptions, dateOpenCounts, selectedDate]);

  const timeSlots = useMemo(
    () => getSampleTimeSlots(selectedDate, selectedBarberId, effectiveDuration),
    [selectedDate, selectedBarberId, effectiveDuration]
  );

  // Clear selected time if changing barber or service duration makes the chosen start time too short
  useEffect(() => {
    if (!selectedTime) return;
    const slotMatch = timeSlots.find((slot) => slot.time === selectedTime && slot.available);
    if (!slotMatch) {
      setSelectedTime('');
    }
  }, [timeSlots, selectedTime]);

  const availableSlotsCount = timeSlots.length;

  const selectedEndTime = useMemo(
    () => (selectedTime ? formatTimeRangeEnd(selectedTime, effectiveDuration) : ''),
    [selectedTime, effectiveDuration]
  );

  const selectedDateMeta = useMemo(
    () => dateOptions.find((d) => d.isoDate === selectedDate) ?? null,
    [dateOptions, selectedDate]
  );

  const toggleService = (serviceId: string) => {
    setErrors((prev) => ({ ...prev, services: undefined }));
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const validateCustomerFields = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!customer.name.trim() || customer.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const digitsOnly = customer.phone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.phone = 'Enter a valid Sri Lankan or international phone number (at least 9 digits).';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(customer.email.trim())) {
      nextErrors.email = 'Please enter a valid email address for your demo summary.';
    }

    return nextErrors;
  };

  const goToStep = (target: StepNumber) => {
    setErrors({});
    setStep(target);
    if (target > maxReachedStep) {
      setMaxReachedStep(target);
    }
  };

  const handleNext = () => {
    if (step === 1) {
      if (selectedServiceIds.length === 0) {
        setErrors({ services: 'Select at least one service to continue.' });
        return;
      }
      goToStep(2);
      return;
    }

    if (step === 2) {
      if (!selectedBarberId) {
        setErrors({ barber: 'Choose a barber or Any available barber.' });
        return;
      }
      goToStep(3);
      return;
    }

    if (step === 3) {
      if (!selectedDate) {
        setErrors({ date: 'Please select an open studio date first.' });
        return;
      }
      if (!selectedTime) {
        setErrors({ time: 'Please select an available appointment time for this date.' });
        return;
      }
      goToStep(4);
      return;
    }

    if (step === 4) {
      const customerErrors = validateCustomerFields();
      if (Object.keys(customerErrors).length > 0) {
        setErrors(customerErrors);
        return;
      }
      goToStep(5);
    }
  };

  const handleBack = () => {
    setErrors({});
    if (step > 1) {
      setStep((step - 1) as StepNumber);
    }
  };

  const handleConfirmDemoBooking = () => {
    const customerErrors = validateCustomerFields();
    if (
      selectedServiceIds.length === 0 ||
      !selectedDate ||
      !selectedTime ||
      Object.keys(customerErrors).length > 0
    ) {
      setErrors(customerErrors);
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const randomCode = `CB-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmationRef(randomCode);
      setIsSubmitting(false);
      setIsConfirmed(true);
    }, 450);
  };

  const handleStartOver = () => {
    setSelectedServiceIds([]);
    setSelectedBarberId('any');
    setSelectedDate('');
    setSelectedTime('');
    setCustomer({ name: '', phone: '', email: '', notes: '' });
    setErrors({});
    setIsConfirmed(false);
    setConfirmationRef('');
    setStep(1);
    setMaxReachedStep(1);
  };

  if (isConfirmed) {
    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-xl border border-[#1A1512]/15 bg-[#EDE6DA] p-6 sm:p-10"
      >
        {/* Clear Demo Banner */}
        <div className="mb-8 flex flex-col gap-3 rounded-lg border border-[#9E4B24]/35 bg-[#F7F3EC] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[#9E4B24]"
            />
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#9E4B24]">
                Demo Appointment Confirmation
              </p>
              <p className="mt-1 text-sm text-[#1A1512]">
                This is a frontend preview confirmation. No real booking or message was sent to {salonConfig.brandName}.
              </p>
            </div>
          </div>
          <span className="font-mono text-sm font-medium tabular-nums text-[#1A1512] shrink-0">
            Ref: {confirmationRef}
          </span>
        </div>

        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1A1512] sm:text-3xl">
          We look forward to welcoming you, {customer.name.split(' ')[0]}.
        </h2>
        <p className="mt-2 text-sm text-[#62564E]">
          Sample itinerary prepared for {salonConfig.addressLines[0]}, {salonConfig.addressLines[1]}.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#1A1512]/12 pt-8 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#62564E]">
              Appointment Details
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-[#1A1512]/10 pb-2.5">
                <dt className="text-[#62564E]">Barber</dt>
                <dd className="font-medium text-[#1A1512]">
                  {selectedBarber ? selectedBarber.name : 'Any available barber'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#1A1512]/10 pb-2.5">
                <dt className="text-[#62564E]">Date</dt>
                <dd className="font-mono text-xs tabular-nums text-[#1A1512]">
                  {selectedDateMeta?.fullLabel ?? selectedDate}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#1A1512]/10 pb-2.5">
                <dt className="text-[#62564E]">Time</dt>
                <dd className="font-mono text-xs tabular-nums text-[#1A1512]">
                  {selectedTime} – {selectedEndTime}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#1A1512]/10 pb-2.5">
                <dt className="text-[#62564E]">Total Duration</dt>
                <dd className="font-mono text-xs tabular-nums text-[#1A1512]">
                  {totalDuration} min
                </dd>
              </div>
              <div className="flex justify-between gap-4 pt-1">
                <dt className="font-medium text-[#1A1512]">Estimated Total</dt>
                <dd className="font-mono text-base font-semibold tabular-nums text-[#9E4B24]">
                  {formatLkr(totalPriceLkr)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#62564E]">
              Selected Services & Guest
            </h3>
            <ul className="space-y-2 border-b border-[#1A1512]/10 pb-4 text-sm">
              {selectedServices.map((svc) => (
                <li key={svc.id} className="flex justify-between gap-4">
                  <span className="text-[#1A1512]">{svc.name}</span>
                  <span className="font-mono text-xs tabular-nums text-[#62564E] shrink-0">
                    {formatLkr(svc.priceLkr)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="space-y-1 text-sm text-[#62564E]">
              <p className="font-medium text-[#1A1512]">{customer.name}</p>
              <p className="font-mono text-xs tabular-nums">{customer.phone}</p>
              <p className="text-xs">{customer.email}</p>
              {customer.notes.trim() && (
                <p className="pt-1 text-xs italic">Note: {customer.notes}</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#1A1512]/12 pt-6">
          <button
            type="button"
            onClick={handleStartOver}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B85D32] px-6 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[#9E4B24] cursor-pointer"
          >
            Book Another Demo Appointment
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#1A1512]/25 px-6 py-2.5 text-sm font-medium text-[#1A1512] transition-colors hover:border-[#1A1512]"
          >
            Return Home
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      {/* 5-Step Progress Rail */}
      <nav aria-label="Booking progress" className="mb-10 border-b border-[#1A1512]/12 pb-6">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3">
          {STEP_LABELS.map((item) => {
            const isCurrent = step === item.step;
            const isCompleted = item.step < step;
            const isReachable = item.step <= maxReachedStep;

            return (
              <li key={item.step} className="last:col-span-2 sm:last:col-span-1">
                <button
                  type="button"
                  disabled={!isReachable}
                  onClick={() => isReachable && goToStep(item.step)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`relative flex w-full min-h-[48px] flex-col items-start justify-center overflow-hidden rounded-xl border px-3 py-2 text-left transition-colors ${
                    isCurrent
                      ? 'border-[#17120F] text-[#F5EFE6]'
                      : isCompleted
                        ? 'border-[#B85D32]/40 bg-[#EDE6DA] text-[#1A1512] hover:border-[#B85D32] cursor-pointer'
                        : isReachable
                          ? 'border-[#1A1512]/15 bg-transparent text-[#1A1512] hover:border-[#1A1512]/40 cursor-pointer'
                          : 'border-[#1A1512]/10 bg-transparent text-[#62564E]/60 cursor-not-allowed'
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'booking-step-pill'}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#17120F]"
                    />
                  )}
                  <span className="relative z-10 flex w-full items-center justify-between font-mono text-[11px] tabular-nums">
                    <span>0{item.step}</span>
                    {isCompleted && (
                      <Check aria-hidden="true" className="h-3 w-3 text-[#9E4B24]" />
                    )}
                  </span>
                  <span className="relative z-10 mt-0.5 text-xs font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main Split Layout: Active Step Panel + Live Summary Ledger */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* STEP 1: SELECT SERVICES */}
              {step === 1 && (
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1A1512]">
                    1. Choose your services
                  </h2>
                  <p className="mt-1.5 text-sm text-[#62564E]">
                    Select one or more haircut, beard, or grooming treatments.
                  </p>

                  {errors.services && (
                    <div
                      role="alert"
                      className="mt-4 flex items-center gap-2 rounded-lg border border-[#B85D32] bg-[#B85D32]/10 px-4 py-3 text-sm text-[#8B3B16]"
                    >
                      <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span>{errors.services}</span>
                    </div>
                  )}

                  <div className="mt-8 space-y-8">
                    {serviceCategories.map((category) => {
                      const items = servicesData.filter((s) => s.category === category);
                      return (
                        <div key={category}>
                          <h3 className="border-b border-[#1A1512]/12 pb-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#9E4B24]">
                            {category}
                          </h3>
                          <div className="divide-y divide-[#1A1512]/10">
                            {items.map((svc) => {
                              const isSelected = selectedServiceIds.includes(svc.id);
                              return (
                                <button
                                  key={svc.id}
                                  type="button"
                                  aria-pressed={isSelected}
                                  onClick={() => toggleService(svc.id)}
                                  className={`flex w-full items-start justify-between gap-4 rounded-lg py-4 px-3 text-left transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#EDE6DA]'
                                      : 'hover:bg-[#EDE6DA]/55'
                                  }`}
                                >
                                  <div className="flex items-start gap-3.5">
                                    <span
                                      aria-hidden="true"
                                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                        isSelected
                                          ? 'border-[#B85D32] bg-[#B85D32] text-[#F5EFE6]'
                                          : 'border-[#1A1512]/30 bg-transparent'
                                      }`}
                                    >
                                      {isSelected && (
                                        <motion.span
                                          initial={
                                            prefersReducedMotion
                                              ? false
                                              : { scale: 0.45, opacity: 0 }
                                          }
                                          animate={{ scale: 1, opacity: 1 }}
                                          transition={{
                                            type: 'spring',
                                            stiffness: 460,
                                            damping: 22,
                                          }}
                                          className="inline-flex items-center justify-center"
                                        >
                                          <Check className="h-3.5 w-3.5" />
                                        </motion.span>
                                      )}
                                    </span>
                                    <div>
                                      <p className="font-display text-base font-semibold text-[#1A1512]">
                                        {svc.name}
                                        {isSelected && (
                                          <span className="ml-2 text-xs font-medium text-[#9E4B24]">
                                            · Selected
                                          </span>
                                        )}
                                      </p>
                                      <p className="mt-1 text-xs leading-relaxed text-[#62564E] sm:text-sm">
                                        {svc.description}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="shrink-0 text-right">
                                    <p className="font-mono text-sm font-medium tabular-nums text-[#1A1512]">
                                      {formatLkr(svc.priceLkr)}
                                    </p>
                                    <p className="mt-0.5 font-mono text-xs tabular-nums text-[#62564E]">
                                      {svc.durationMinutes} min
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: CHOOSE BARBER */}
              {step === 2 && (
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1A1512]">
                    2. Choose your barber
                  </h2>
                  <p className="mt-1.5 text-sm text-[#62564E]">
                    Select a preferred barber or let us assign the first available chair.
                  </p>

                  {errors.barber && (
                    <div
                      role="alert"
                      className="mt-4 flex items-center gap-2 rounded-lg border border-[#B85D32] bg-[#B85D32]/10 px-4 py-3 text-sm text-[#8B3B16]"
                    >
                      <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span>{errors.barber}</span>
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Any Available Barber Option */}
                    <button
                      type="button"
                      aria-pressed={selectedBarberId === 'any'}
                      onClick={() => {
                        setSelectedBarberId('any');
                        setErrors((prev) => ({ ...prev, barber: undefined }));
                      }}
                      className={`flex min-h-[120px] flex-col justify-between rounded-xl border p-5 text-left transition-all cursor-pointer sm:col-span-2 ${
                        selectedBarberId === 'any'
                          ? 'border-[#B85D32] bg-[#EDE6DA]'
                          : 'border-[#1A1512]/15 bg-transparent hover:border-[#1A1512]/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#17120F] text-[#F5EFE6]">
                            <Scissors aria-hidden="true" className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-display text-base font-semibold text-[#1A1512]">
                              Any available barber
                            </h3>
                            <p className="mt-1 text-sm text-[#62564E]">
                              Widest range of dates and time slots across all senior chairs.
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-medium whitespace-nowrap ${
                            selectedBarberId === 'any' ? 'text-[#9E4B24]' : 'text-[#62564E]'
                          }`}
                        >
                          {selectedBarberId === 'any' ? 'Selected' : 'Select'}
                        </span>
                      </div>
                    </button>

                    {barbersData.map((barber) => {
                      const isSelected = selectedBarberId === barber.id;
                      return (
                        <button
                          key={barber.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setSelectedBarberId(barber.id);
                            setErrors((prev) => ({ ...prev, barber: undefined }));
                          }}
                          className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#B85D32] bg-[#EDE6DA]'
                              : 'border-[#1A1512]/15 bg-transparent hover:border-[#1A1512]/40'
                          }`}
                        >
                          <div className="flex items-start gap-3.5">
                            <img
                              src={barber.portraitUrl}
                              alt={barber.portraitAlt}
                              referrerPolicy="no-referrer"
                              className="h-16 w-14 shrink-0 rounded-xl bg-[#231B16] object-cover object-top"
                            />
                            <div className="flex-1">
                              <div className="flex items-baseline justify-between gap-2">
                                <h3 className="font-display text-base font-semibold text-[#1A1512]">
                                  {barber.name}
                                </h3>
                                {isSelected && (
                                  <Check
                                    aria-hidden="true"
                                    className="h-4 w-4 shrink-0 text-[#9E4B24]"
                                  />
                                )}
                              </div>
                              <p className="text-xs font-medium text-[#9E4B24]">{barber.role}</p>
                              <p className="mt-1.5 text-xs text-[#62564E]">
                                {barber.specialties.slice(0, 2).join(' · ')}
                              </p>
                            </div>
                          </div>
                          <div className="mt-4 flex items-center justify-between border-t border-[#1A1512]/10 pt-2.5 text-xs">
                            <span className="font-mono tabular-nums text-[#62564E]">
                              {barber.experienceYears} yrs exp.
                            </span>
                            <span className={isSelected ? 'font-medium text-[#9E4B24]' : 'text-[#62564E]'}>
                              {isSelected ? 'Selected' : 'Choose'}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: CHOOSE DATE & TIME */}
              {step === 3 && (
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1A1512]">
                    3. Select a date & time
                  </h2>
                  <p className="mt-1.5 text-sm text-[#62564E]">
                    Showing dates and start times with at least{' '}
                    <span className="font-mono font-medium tabular-nums text-[#1A1512]">
                      {totalDuration} min
                    </span>{' '}
                    free for{' '}
                    <span className="font-medium text-[#1A1512]">
                      {selectedBarber ? selectedBarber.name : 'Any available barber'}
                    </span>
                    . Closed on Mondays.
                  </p>

                  {errors.date && (
                    <div
                      role="alert"
                      className="mt-4 flex items-center gap-2 rounded-lg border border-[#B85D32] bg-[#B85D32]/10 px-4 py-3 text-sm text-[#8B3B16]"
                    >
                      <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span>{errors.date}</span>
                    </div>
                  )}

                  <div className="mt-6">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#62564E]">
                        Step A · Studio Date
                      </h3>
                      {selectedDateMeta && (
                        <span className="font-mono text-xs tabular-nums text-[#9E4B24]">
                          {selectedDateMeta.fullLabel}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
                      {dateOptions.map((d) => {
                        const dayOpenCount = dateOpenCounts[d.isoDate] ?? 0;
                        const disabled =
                          d.isClosedDay || !d.hasBarberAvailability || dayOpenCount === 0;
                        const isSelected = selectedDate === d.isoDate;

                        return (
                          <button
                            key={d.isoDate}
                            type="button"
                            disabled={disabled}
                            aria-pressed={isSelected}
                            onClick={() => {
                              setSelectedDate(d.isoDate);
                              setSelectedTime('');
                              setErrors((prev) => ({
                                ...prev,
                                date: undefined,
                                time: undefined,
                              }));
                            }}
                            className={`flex min-h-[96px] flex-col justify-between rounded-lg border p-3.5 text-left transition-all ${
                              disabled
                                ? 'border-[#1A1512]/10 bg-[#EDE6DA]/40 text-[#62564E]/55 cursor-not-allowed'
                                : isSelected
                                  ? 'border-[#B85D32] bg-[#17120F] text-[#F5EFE6] cursor-pointer'
                                  : 'border-[#1A1512]/18 bg-transparent text-[#1A1512] hover:border-[#B85D32] cursor-pointer'
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-1">
                              <span className="text-xs font-medium">{d.weekdayShort}</span>
                              <span
                                className={`text-[11px] ${
                                  isSelected ? 'text-[#F5EFE6]/70' : 'text-[#62564E]'
                                }`}
                              >
                                {d.monthShort}
                              </span>
                            </div>
                            <span className="font-display text-2xl font-semibold tabular-nums">
                              {d.dayNumber}
                            </span>
                            <span
                              className={`font-mono text-[11px] tabular-nums ${
                                disabled
                                  ? 'text-[#62564E]/70'
                                  : isSelected
                                    ? 'text-[#D98258]'
                                    : 'text-[#9E4B24]'
                              }`}
                            >
                              {d.isClosedDay
                                ? 'Closed'
                                : !d.hasBarberAvailability
                                  ? 'Off duty'
                                  : dayOpenCount === 0
                                    ? `No ${totalDuration}m`
                                    : `${dayOpenCount} open`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step B: Available Time Slots revealed once a date is selected */}
                  <div className="mt-8 border-t border-[#1A1512]/12 pt-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#62564E]">
                        Step B · Available {totalDuration}-Min Start Times
                      </h3>
                      {selectedDateMeta && (
                        <span className="font-mono text-xs tabular-nums text-[#62564E]">
                          {availableSlotsCount} open {availableSlotsCount === 1 ? 'window' : 'windows'}
                        </span>
                      )}
                    </div>

                    {errors.time && (
                      <div
                        role="alert"
                        className="mt-4 flex items-center gap-2 rounded-lg border border-[#B85D32] bg-[#B85D32]/10 px-4 py-3 text-sm text-[#8B3B16]"
                      >
                        <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                        <span>{errors.time}</span>
                      </div>
                    )}

                    {!selectedDate ? (
                      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-dashed border-[#1A1512]/20 bg-[#EDE6DA]/40 px-5 py-6 text-sm text-[#62564E] sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                          <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-[#9E4B24]" />
                          <span>
                            {Object.values(dateOpenCounts).every((c) => c === 0) ? (
                              <>
                                No single {totalDuration}-minute unbroken window is free in the next 14 days for this chair.
                              </>
                            ) : (
                              <>
                                Select an open date above to view available {totalDuration}-minute windows for{' '}
                                <strong className="font-medium text-[#1A1512]">
                                  {selectedBarber ? selectedBarber.name : 'any available barber'}
                                </strong>
                                .
                              </>
                            )}
                          </span>
                        </div>
                        {Object.values(dateOpenCounts).every((c) => c === 0) && (
                          <button
                            type="button"
                            onClick={() => goToStep(1)}
                            className="shrink-0 text-xs font-medium text-[#9E4B24] underline underline-offset-4 hover:text-[#1A1512] cursor-pointer"
                          >
                            Adjust services
                          </button>
                        )}
                      </div>
                    ) : (
                      <motion.div
                        key={`${selectedDate}-${selectedBarberId}-${effectiveDuration}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-5 space-y-6"
                      >
                        {availableSlotsCount === 0 ? (
                          <div className="rounded-xl border border-[#B85D32]/35 bg-[#EDE6DA]/60 px-5 py-5 text-sm text-[#62564E]">
                            No continuous {totalDuration}-minute window is open on{' '}
                            <strong className="font-medium text-[#1A1512]">
                              {selectedDateMeta?.fullLabel}
                            </strong>
                            . Please choose another date above.
                          </div>
                        ) : (
                          (['Morning', 'Afternoon', 'Evening'] as const).map((period) => {
                            const periodSlots = timeSlots.filter((slot) => slot.period === period);
                            if (periodSlots.length === 0) return null;

                            return (
                              <div key={period}>
                                <h4 className="mb-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#62564E]">
                                  {period}
                                </h4>
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                  {periodSlots.map((slot, slotIdx) => {
                                    const isSelected = selectedTime === slot.time;
                                    return (
                                      <motion.button
                                        key={slot.time}
                                        type="button"
                                        aria-pressed={isSelected}
                                        initial={
                                          prefersReducedMotion
                                            ? false
                                            : { opacity: 0, y: 6 }
                                        }
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                          duration: 0.2,
                                          delay: prefersReducedMotion
                                            ? 0
                                            : Math.min(slotIdx * 0.025, 0.16),
                                          ease: [0.22, 1, 0.36, 1],
                                        }}
                                        onClick={() => {
                                          setSelectedTime(slot.time);
                                          setErrors((prev) => ({ ...prev, time: undefined }));
                                        }}
                                        className={`flex min-h-[64px] flex-col justify-between rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer active:scale-[0.985] ${
                                          isSelected
                                            ? 'border-[#B85D32] bg-[#17120F] text-[#F5EFE6]'
                                            : 'border-[#1A1512]/20 bg-transparent text-[#1A1512] hover:border-[#B85D32]'
                                        }`}
                                      >
                                        <div className="flex w-full items-center justify-between gap-2">
                                          <span className="font-mono text-sm font-semibold tabular-nums">
                                            {slot.time}
                                          </span>
                                          <span
                                            className={`text-[11px] ${
                                              isSelected ? 'text-[#D98258]' : 'text-[#9E4B24]'
                                            }`}
                                          >
                                            {isSelected ? 'Selected' : 'Open'}
                                          </span>
                                        </div>
                                        <span
                                          className={`mt-1 font-mono text-[11px] tabular-nums ${
                                            isSelected ? 'text-[#F5EFE6]/75' : 'text-[#62564E]'
                                          }`}
                                        >
                                          {slot.time} – {slot.endTime}
                                        </span>
                                      </motion.button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })
                        )}
                      </motion.div>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 4: CUSTOMER DETAILS */}
              {step === 4 && (
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1A1512]">
                    4. Your details
                  </h2>
                  <p className="mt-1.5 text-sm text-[#62564E]">
                    Used solely for this frontend demo summary—nothing is transmitted externally.
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#1A1512]"
                      >
                        Full Name <span className="text-[#9E4B24]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g., Kavinda Fernando"
                        value={customer.name}
                        onChange={(e) => {
                          setCustomer((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        className={`mt-2 block min-h-[46px] w-full rounded-lg border bg-[#F7F3EC] px-4 py-2.5 text-sm text-[#1A1512] placeholder:text-[#62564E]/60 ${
                          errors.name ? 'border-[#B85D32]' : 'border-[#1A1512]/25'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="booking-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E4B24]"
                        >
                          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-sm font-medium text-[#1A1512]"
                        >
                          Phone / WhatsApp <span className="text-[#9E4B24]">*</span>
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+94 77 123 4567"
                          value={customer.phone}
                          onChange={(e) => {
                            setCustomer((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                          className={`mt-2 block min-h-[46px] w-full rounded-lg border bg-[#F7F3EC] px-4 py-2.5 font-mono text-sm tabular-nums text-[#1A1512] placeholder:font-sans placeholder:text-[#62564E]/60 ${
                            errors.phone ? 'border-[#B85D32]' : 'border-[#1A1512]/25'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="booking-phone-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E4B24]"
                          >
                            <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-sm font-medium text-[#1A1512]"
                        >
                          Email Address <span className="text-[#9E4B24]">*</span>
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          autoComplete="email"
                          placeholder="kavinda@example.lk"
                          value={customer.email}
                          onChange={(e) => {
                            setCustomer((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'booking-email-error' : undefined}
                          className={`mt-2 block min-h-[46px] w-full rounded-lg border bg-[#F7F3EC] px-4 py-2.5 text-sm text-[#1A1512] placeholder:text-[#62564E]/60 ${
                            errors.email ? 'border-[#B85D32]' : 'border-[#1A1512]/25'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="booking-email-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E4B24]"
                          >
                            <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-sm font-medium text-[#1A1512]"
                      >
                        Style Preferences or Notes{' '}
                        <span className="text-xs font-normal text-[#62564E]">(Optional)</span>
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        placeholder="e.g., Low taper on sides, keep length on crown."
                        value={customer.notes}
                        onChange={(e) =>
                          setCustomer((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        className="mt-2 block w-full rounded-lg border border-[#1A1512]/25 bg-[#F7F3EC] px-4 py-2.5 text-sm text-[#1A1512] placeholder:text-[#62564E]/60"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5: REVIEW DETAILS */}
              {step === 5 && (
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1A1512]">
                    5. Review your appointment
                  </h2>
                  <p className="mt-1.5 text-sm text-[#62564E]">
                    Verify your selections below or edit any step before generating your demo confirmation.
                  </p>

                  <div className="mt-6 divide-y divide-[#1A1512]/12 rounded-xl border border-[#1A1512]/15 bg-[#EDE6DA]">
                    <div className="flex items-start justify-between gap-4 p-5">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#62564E]">
                          Services
                        </p>
                        <ul className="mt-2 space-y-1 text-sm text-[#1A1512]">
                          {selectedServices.map((svc) => (
                            <li key={svc.id}>
                              {svc.name}{' '}
                              <span className="font-mono text-xs tabular-nums text-[#62564E]">
                                ({svc.durationMinutes} min · {formatLkr(svc.priceLkr)})
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() => goToStep(1)}
                        className="text-xs font-medium text-[#9E4B24] underline underline-offset-4 hover:text-[#1A1512] cursor-pointer shrink-0"
                      >
                        Edit
                      </button>
                    </div>

                    <div className="flex items-start justify-between gap-4 p-5">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#62564E]">
                          Barber
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-[#1A1512]">
                          {selectedBarber ? selectedBarber.name : 'Any available barber'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="text-xs font-medium text-[#9E4B24] underline underline-offset-4 hover:text-[#1A1512] cursor-pointer shrink-0"
                      >
                        Edit
                      </button>
                    </div>

                    <div className="flex items-start justify-between gap-4 p-5">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#62564E]">
                          Date & Time
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-[#1A1512]">
                          {selectedDateMeta?.fullLabel} ·{' '}
                          <span className="font-mono tabular-nums">
                            {selectedTime} – {selectedEndTime}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => goToStep(3)}
                        className="text-xs font-medium text-[#9E4B24] underline underline-offset-4 hover:text-[#1A1512] cursor-pointer shrink-0"
                      >
                        Edit
                      </button>
                    </div>

                    <div className="flex items-start justify-between gap-4 p-5">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#62564E]">
                          Client Info
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-[#1A1512]">
                          {customer.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs tabular-nums text-[#62564E]">
                          {customer.phone} · {customer.email}
                        </p>
                        {customer.notes.trim() && (
                          <p className="mt-1 text-xs text-[#62564E]">
                            Notes: {customer.notes}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => goToStep(4)}
                        className="text-xs font-medium text-[#9E4B24] underline underline-offset-4 hover:text-[#1A1512] cursor-pointer shrink-0"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Wizard Navigation Controls */}
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#1A1512]/12 pt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1A1512]/25 px-5 py-2.5 text-sm font-medium text-[#1A1512] transition-colors hover:border-[#1A1512] cursor-pointer"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#B85D32] px-6 py-2.5 text-sm font-medium text-[#F5EFE6] transition-all duration-200 hover:bg-[#9E4B24] active:scale-[0.985] cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmDemoBooking}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#B85D32] px-7 py-2.5 text-sm font-medium text-[#F5EFE6] transition-all duration-200 hover:bg-[#9E4B24] disabled:opacity-65 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                    <span>Preparing Confirmation…</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Demo Booking</span>
                    <Check aria-hidden="true" className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Live Appointment Summary Ledger */}
        <aside
          aria-label="Booking summary"
          className="rounded-xl border border-[#1A1512]/15 bg-[#EDE6DA] p-6 lg:sticky lg:top-24 lg:col-span-4"
        >
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E4B24]">
            Appointment Summary
          </p>

          <div className="mt-5 space-y-4 border-b border-[#1A1512]/12 pb-5 text-sm">
            <div className="flex items-start gap-3">
              <Scissors aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#62564E]" />
              <div className="flex-1">
                <p className="text-xs text-[#62564E]">Services</p>
                {selectedServices.length === 0 ? (
                  <p className="mt-0.5 text-xs text-[#62564E]/80">None selected yet</p>
                ) : (
                  <ul className="mt-1 space-y-1">
                    {selectedServices.map((svc) => (
                      <li key={svc.id} className="flex justify-between gap-2 text-xs">
                        <span className="font-medium text-[#1A1512]">{svc.name}</span>
                        <span className="font-mono tabular-nums text-[#62564E] shrink-0">
                          {formatLkr(svc.priceLkr)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#62564E]" />
              <div>
                <p className="text-xs text-[#62564E]">Barber</p>
                <p className="mt-0.5 text-xs font-medium text-[#1A1512]">
                  {selectedBarber ? selectedBarber.name : 'Any available barber'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#62564E]" />
              <div>
                <p className="text-xs text-[#62564E]">Date</p>
                <p className="mt-0.5 text-xs font-medium text-[#1A1512]">
                  {selectedDateMeta ? selectedDateMeta.fullLabel : 'Not selected yet'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#62564E]" />
              <div>
                <p className="text-xs text-[#62564E]">Time & Duration</p>
                <p className="mt-0.5 font-mono text-xs tabular-nums text-[#1A1512]">
                  {selectedTime ? `${selectedTime} – ${selectedEndTime}` : '—'} · {totalDuration} min
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-baseline justify-between">
            <span className="text-sm font-medium text-[#1A1512]">Sample Total</span>
            <span className="font-mono text-xl font-semibold tabular-nums text-[#1A1512]">
              {formatLkr(totalPriceLkr)}
            </span>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-[#62564E]">
            Demo booking flow · No payment required online · {salonConfig.neighborhood}
          </p>
        </aside>
      </div>
    </div>
  );
}
