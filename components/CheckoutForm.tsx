'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
} from 'lucide-react';
import { useBag, type BagLineItem } from '@/context/BagContext';
import { formatLkr, salonConfig } from '@/data/siteConfig';

type PaymentMethod = 'card' | 'pickup' | 'cod';
type CardFulfillment = 'delivery' | 'pickup';

interface CheckoutFields {
  fullName: string;
  phone: string;
  email: string;
  streetAddress: string;
  province: string;
  area: string;
  postalCode: string;
  deliveryNotes: string;
  pickupWindow: string;
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

interface FieldErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  streetAddress?: string;
  postalCode?: string;
  cardName?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvc?: string;
}

interface ConfirmedOrderSnapshot {
  orderRef: string;
  method: PaymentMethod;
  fulfillment: CardFulfillment;
  items: BagLineItem[];
  subtotalLkr: number;
  processingFeeLkr: number;
  deliveryFeeLkr: number;
  grandTotalLkr: number;
  customerName: string;
  phone: string;
  email: string;
  addressSummary: string;
  pickupWindow: string;
  cardLast4?: string;
}

const SRI_LANKA_PROVINCES: Array<{ province: string; districts: string[] }> = [
  {
    province: 'Western Province',
    districts: ['Colombo', 'Gampaha', 'Kalutara'],
  },
  {
    province: 'Central Province',
    districts: ['Kandy', 'Matale', 'Nuwara Eliya'],
  },
  {
    province: 'Southern Province',
    districts: ['Galle', 'Matara', 'Hambantota'],
  },
  {
    province: 'North Western Province',
    districts: ['Kurunegala', 'Puttalam'],
  },
  {
    province: 'Sabaragamuwa Province',
    districts: ['Ratnapura', 'Kegalle'],
  },
  {
    province: 'Uva Province',
    districts: ['Badulla', 'Monaragala'],
  },
  {
    province: 'North Central Province',
    districts: ['Anuradhapura', 'Polonnaruwa'],
  },
  {
    province: 'Eastern Province',
    districts: ['Trincomalee', 'Batticaloa', 'Ampara'],
  },
  {
    province: 'Northern Province',
    districts: ['Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu'],
  },
];

const PICKUP_WINDOWS = [
  'Today · 14:00 – 19:00',
  'Tomorrow · 10:00 – 14:00',
  'Tomorrow · 14:00 – 19:00',
  'This Weekend · Studio Hours',
];

const CARD_FEE_RATE = 0.03;
const DELIVERY_FEE_LKR = 350;
const FREE_DELIVERY_THRESHOLD_LKR = 12000;

function formatCardNumberInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiryInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function CheckoutForm() {
  const { items, subtotalLkr, updateQuantity, removeItem, clearBag } = useBag();
  const prefersReducedMotion = useReducedMotion();

  const [method, setMethod] = useState<PaymentMethod>('card');
  const [cardFulfillment, setCardFulfillment] = useState<CardFulfillment>('delivery');
  const [fields, setFields] = useState<CheckoutFields>({
    fullName: '',
    phone: '',
    email: '',
    streetAddress: '',
    province: SRI_LANKA_PROVINCES[0].province,
    area: SRI_LANKA_PROVINCES[0].districts[0],
    postalCode: '',
    deliveryNotes: '',
    pickupWindow: PICKUP_WINDOWS[0],
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderSnapshot | null>(null);

  const requiresDelivery =
    method === 'cod' || (method === 'card' && cardFulfillment === 'delivery');

  const processingFeeLkr = useMemo(() => {
    if (method !== 'card' || subtotalLkr <= 0) return 0;
    return Math.round(subtotalLkr * CARD_FEE_RATE);
  }, [method, subtotalLkr]);

  const deliveryFeeLkr = useMemo(() => {
    if (!requiresDelivery || subtotalLkr <= 0) return 0;
    return subtotalLkr >= FREE_DELIVERY_THRESHOLD_LKR ? 0 : DELIVERY_FEE_LKR;
  }, [requiresDelivery, subtotalLkr]);

  const grandTotalLkr = subtotalLkr + processingFeeLkr + deliveryFeeLkr;

  const updateField = <K extends keyof CheckoutFields>(
    key: K,
    value: CheckoutFields[K]
  ) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    if (fields.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (fields.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid Sri Lankan or international phone number.';
    }
    if (!fields.email.includes('@') || !fields.email.includes('.')) {
      nextErrors.email = 'Enter a valid email address for the order summary.';
    }
    if (requiresDelivery && fields.streetAddress.trim().length < 5) {
      nextErrors.streetAddress = 'Please enter your street address for courier delivery.';
    }
    if (requiresDelivery && !/^\d{4,6}$/.test(fields.postalCode.trim())) {
      nextErrors.postalCode = 'Enter a 5-digit Sri Lankan postal / zip code (e.g. 00700).';
    }
    if (method === 'card') {
      if (fields.cardName.trim().length < 2) {
        nextErrors.cardName = 'Enter the name printed on the sample card.';
      }
      if (fields.cardNumber.replace(/\D/g, '').length < 16) {
        nextErrors.cardNumber = 'Enter 16 demo card digits.';
      }
      if (!/^\d{2}\/\d{2}$/.test(fields.cardExpiry.trim())) {
        nextErrors.cardExpiry = 'Use MM/YY format.';
      }
      const cvcDigits = fields.cardCvc.replace(/\D/g, '');
      if (cvcDigits.length < 3 || cvcDigits.length > 4) {
        nextErrors.cardCvc = 'Enter 3–4 digits.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    const snapshotItems = items.map((item) => ({ ...item }));
    const rawCardDigits = fields.cardNumber.replace(/\D/g, '');
    const orderNum = Math.floor(1000 + Math.random() * 9000);

    window.setTimeout(() => {
      setConfirmedOrder({
        orderRef: `CB-ORD-${orderNum}`,
        method,
        fulfillment: requiresDelivery ? 'delivery' : 'pickup',
        items: snapshotItems,
        subtotalLkr,
        processingFeeLkr,
        deliveryFeeLkr,
        grandTotalLkr,
        customerName: fields.fullName.trim(),
        phone: fields.phone.trim(),
        email: fields.email.trim(),
        addressSummary: requiresDelivery
          ? `${fields.streetAddress.trim()}, ${fields.area}, ${fields.province} ${fields.postalCode.trim()}`
          : `${salonConfig.addressLines[0]}, ${salonConfig.addressLines[1]}`,
        pickupWindow: fields.pickupWindow,
        cardLast4: method === 'card' ? rawCardDigits.slice(-4) : undefined,
      });
      clearBag();
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 450);
  };

  if (confirmedOrder) {
    const methodLabel =
      confirmedOrder.method === 'card'
        ? `Card Payment (Demo ·••• ${confirmedOrder.cardLast4})`
        : confirmedOrder.method === 'pickup'
          ? 'In-Shop Pickup (Pay at Counter)'
          : 'Cash on Delivery';

    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl rounded-xl border border-[#1A1512]/15 bg-[#EDE6DA]/45 p-7 sm:p-10"
      >
        <div className="flex items-start gap-3 border-b border-[#1A1512]/12 pb-6">
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-6 w-6 shrink-0 text-[#9E4B24]"
          />
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9E4B24]">
              Demo Order Confirmation
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#1A1512] sm:text-3xl">
              Thank you, {confirmedOrder.customerName}.
            </h2>
            <p className="mt-2 text-sm text-[#62564E]">
              Reference{' '}
              <span className="font-mono font-semibold tabular-nums text-[#1A1512]">
                {confirmedOrder.orderRef}
              </span>{' '}
              has been recorded for this frontend demonstration. No real payment or courier dispatch was triggered.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-5 border-b border-[#1A1512]/12 pb-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs tracking-[0.12em] uppercase text-[#62564E]">
              Payment Method
            </dt>
            <dd className="mt-1 font-medium text-[#1A1512]">{methodLabel}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.12em] uppercase text-[#62564E]">
              {confirmedOrder.fulfillment === 'delivery'
                ? 'Delivery Destination'
                : 'Studio Collection'}
            </dt>
            <dd className="mt-1 text-[#1A1512]">{confirmedOrder.addressSummary}</dd>
            {confirmedOrder.fulfillment === 'pickup' && (
              <dd className="mt-0.5 text-xs text-[#9E4B24]">
                Preferred window: {confirmedOrder.pickupWindow}
              </dd>
            )}
          </div>
          <div>
            <dt className="text-xs tracking-[0.12em] uppercase text-[#62564E]">
              Contact
            </dt>
            <dd className="mt-1 font-mono text-xs tabular-nums text-[#1A1512]">
              {confirmedOrder.phone} · {confirmedOrder.email}
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.12em] uppercase text-[#62564E]">
              Total Amount
            </dt>
            <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#9E4B24]">
              {formatLkr(confirmedOrder.grandTotalLkr)}
            </dd>
          </div>
        </dl>

        <div className="mt-6 space-y-2.5 border-b border-[#1A1512]/12 pb-6 text-sm">
          {confirmedOrder.items.map(({ product, quantity }) => (
            <div key={product.id} className="flex justify-between gap-4">
              <span className="text-[#1A1512]">
                {product.name}{' '}
                <span className="font-mono text-xs text-[#62564E]">×{quantity}</span>
              </span>
              <span className="font-mono tabular-nums text-[#1A1512]">
                {formatLkr(product.priceLkr * quantity)}
              </span>
            </div>
          ))}
          {confirmedOrder.processingFeeLkr > 0 && (
            <div className="flex justify-between gap-4 text-xs text-[#62564E]">
              <span>Card Processing Fee (3%)</span>
              <span className="font-mono tabular-nums">
                {formatLkr(confirmedOrder.processingFeeLkr)}
              </span>
            </div>
          )}
          {confirmedOrder.fulfillment === 'delivery' && (
            <div className="flex justify-between gap-4 text-xs text-[#62564E]">
              <span>Colombo Courier Delivery</span>
              <span className="font-mono tabular-nums">
                {confirmedOrder.deliveryFeeLkr === 0
                  ? 'Free'
                  : formatLkr(confirmedOrder.deliveryFeeLkr)}
              </span>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B85D32] px-6 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[#9E4B24]"
          >
            Continue Browsing Shop
          </Link>
          <Link
            href="/book"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#1A1512]/25 px-6 py-2.5 text-sm font-medium text-[#1A1512] transition-colors hover:border-[#1A1512]"
          >
            Book a Chair Session
          </Link>
        </div>
      </motion.div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-[#1A1512]/12 bg-[#EDE6DA]/45 p-10 text-center">
        <ShoppingBag
          aria-hidden="true"
          className="mx-auto h-7 w-7 text-[#9E4B24]"
        />
        <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#1A1512]">
          Your grooming bag is empty
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#62564E]">
          Add clays, Kandy cedarwood beard oil, sea salt tonic, or carved horn combs from the apothecary before proceeding to checkout.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#17120F] px-6 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[#B85D32]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            <span>Return to Shop</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Left Column: Method Selection, Customer Info & Conditional Payment/Delivery Fields */}
      <div className="space-y-10 lg:col-span-7">
        {/* 1. Payment & Fulfillment Option */}
        <section aria-labelledby="checkout-method-heading">
          <div className="flex items-baseline justify-between border-b border-[#1A1512]/12 pb-3">
            <h2
              id="checkout-method-heading"
              className="font-display text-xl font-semibold tracking-[-0.015em]"
            >
              1. Payment &amp; Fulfillment Method
            </h2>
            <span className="font-mono text-xs text-[#62564E]">3 options</span>
          </div>

          <div
            role="radiogroup"
            aria-label="Choose payment and fulfillment method"
            className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {/* Card Payment */}
            <button
              type="button"
              role="radio"
              aria-checked={method === 'card'}
              onClick={() => setMethod('card')}
              className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors cursor-pointer ${
                method === 'card'
                  ? 'border-[#B85D32] bg-[#17120F] text-[#F5EFE6]'
                  : 'border-[#1A1512]/16 bg-[#EDE6DA]/40 text-[#1A1512] hover:border-[#1A1512]/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <CreditCard
                  aria-hidden="true"
                  className={`h-5 w-5 ${
                    method === 'card' ? 'text-[#D98258]' : 'text-[#9E4B24]'
                  }`}
                />
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    method === 'card' ? 'text-[#D98258]' : 'text-[#9E4B24]'
                  }`}
                >
                  +3% fee
                </span>
              </div>
              <div className="mt-5">
                <p className="font-display text-base font-semibold">Card Payment</p>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    method === 'card' ? 'text-[#C2B8AE]' : 'text-[#62564E]'
                  }`}
                >
                  Visa / Mastercard demo with small 3% processing fee.
                </p>
              </div>
            </button>

            {/* In-Shop Pickup */}
            <button
              type="button"
              role="radio"
              aria-checked={method === 'pickup'}
              onClick={() => setMethod('pickup')}
              className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors cursor-pointer ${
                method === 'pickup'
                  ? 'border-[#B85D32] bg-[#17120F] text-[#F5EFE6]'
                  : 'border-[#1A1512]/16 bg-[#EDE6DA]/40 text-[#1A1512] hover:border-[#1A1512]/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <Store
                  aria-hidden="true"
                  className={`h-5 w-5 ${
                    method === 'pickup' ? 'text-[#D98258]' : 'text-[#9E4B24]'
                  }`}
                />
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    method === 'pickup' ? 'text-[#D98258]' : 'text-[#62564E]'
                  }`}
                >
                  LKR 0 fee
                </span>
              </div>
              <div className="mt-5">
                <p className="font-display text-base font-semibold">In-Shop Pickup</p>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    method === 'pickup' ? 'text-[#C2B8AE]' : 'text-[#62564E]'
                  }`}
                >
                  Collect at Ward Place, Colombo 07. Pay at counter.
                </p>
              </div>
            </button>

            {/* Cash on Delivery */}
            <button
              type="button"
              role="radio"
              aria-checked={method === 'cod'}
              onClick={() => setMethod('cod')}
              className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors cursor-pointer ${
                method === 'cod'
                  ? 'border-[#B85D32] bg-[#17120F] text-[#F5EFE6]'
                  : 'border-[#1A1512]/16 bg-[#EDE6DA]/40 text-[#1A1512] hover:border-[#1A1512]/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <Banknote
                  aria-hidden="true"
                  className={`h-5 w-5 ${
                    method === 'cod' ? 'text-[#D98258]' : 'text-[#9E4B24]'
                  }`}
                />
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    method === 'cod' ? 'text-[#D98258]' : 'text-[#62564E]'
                  }`}
                >
                  0% card fee
                </span>
              </div>
              <div className="mt-5">
                <p className="font-display text-base font-semibold">
                  Cash on Delivery
                </p>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    method === 'cod' ? 'text-[#C2B8AE]' : 'text-[#62564E]'
                  }`}
                >
                  Pay our courier in cash when your order arrives.
                </p>
              </div>
            </button>
          </div>

          {/* Card Payment Fulfillment Sub-Toggle */}
          <AnimatePresence initial={false}>
            {method === 'card' && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.24 }}
                className="overflow-hidden"
              >
                <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#1A1512]/12 bg-[#EDE6DA]/55 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-medium text-[#1A1512]">
                    How would you like to receive your order?
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCardFulfillment('delivery')}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        cardFulfillment === 'delivery'
                          ? 'border-[#17120F] bg-[#17120F] text-[#F5EFE6]'
                          : 'border-[#1A1512]/20 bg-[#F7F3EC] text-[#1A1512]'
                      }`}
                    >
                      <Truck aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Courier Delivery</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardFulfillment('pickup')}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        cardFulfillment === 'pickup'
                          ? 'border-[#17120F] bg-[#17120F] text-[#F5EFE6]'
                          : 'border-[#1A1512]/20 bg-[#F7F3EC] text-[#1A1512]'
                      }`}
                    >
                      <Store aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>In-Shop Pickup</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* 2. Contact Information */}
        <section aria-labelledby="checkout-contact-heading">
          <div className="border-b border-[#1A1512]/12 pb-3">
            <h2
              id="checkout-contact-heading"
              className="font-display text-xl font-semibold tracking-[-0.015em]"
            >
              2. Your Details
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-name"
                className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
              >
                Full Name *
              </label>
              <input
                id="checkout-name"
                type="text"
                value={fields.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="e.g. Kavinda Fernando"
                className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 text-sm text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4B24]">
                  <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-phone"
                className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
              >
                Mobile Number *
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={fields.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="+94 77 123 4567"
                className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 font-mono text-sm text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4B24]">
                  <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-email"
                className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
              >
                Email Address *
              </label>
              <input
                id="checkout-email"
                type="email"
                value={fields.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="you@example.com"
                className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 text-sm text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4B24]">
                  <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 3. Delivery Address OR In-Shop Pickup Schedule */}
        <section aria-labelledby="checkout-fulfillment-heading">
          <div className="border-b border-[#1A1512]/12 pb-3">
            <h2
              id="checkout-fulfillment-heading"
              className="font-display text-xl font-semibold tracking-[-0.015em]"
            >
              {requiresDelivery ? '3. Delivery Address' : '3. Studio Pickup Window'}
            </h2>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {requiresDelivery ? (
              <motion.div
                key="checkout-delivery-fields"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
                  >
                    Street Address &amp; House / Apartment No. *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={fields.streetAddress}
                    onChange={(e) => updateField('streetAddress', e.target.value)}
                    placeholder="e.g. No. 18 Rosmead Place, Apt 4B"
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 text-sm text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
                  />
                  {errors.streetAddress && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4B24]">
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{errors.streetAddress}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-province"
                    className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
                  >
                    Province
                  </label>
                  <select
                    id="checkout-province"
                    value={fields.province}
                    onChange={(e) => {
                      const nextProvince = e.target.value;
                      const match =
                        SRI_LANKA_PROVINCES.find((p) => p.province === nextProvince) ??
                        SRI_LANKA_PROVINCES[0];
                      setFields((prev) => ({
                        ...prev,
                        province: nextProvince,
                        area: match.districts[0],
                      }));
                    }}
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 text-sm text-[#1A1512] focus:border-[#B85D32] focus:outline-none"
                  >
                    {SRI_LANKA_PROVINCES.map((item) => (
                      <option key={item.province} value={item.province}>
                        {item.province}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="checkout-area"
                    className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
                  >
                    District
                  </label>
                  <select
                    id="checkout-area"
                    value={fields.area}
                    onChange={(e) => {
                      const nextDistrict = e.target.value;
                      const ownerProvince = SRI_LANKA_PROVINCES.find((p) =>
                        p.districts.includes(nextDistrict)
                      );
                      setFields((prev) => ({
                        ...prev,
                        area: nextDistrict,
                        province: ownerProvince ? ownerProvince.province : prev.province,
                      }));
                    }}
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 text-sm text-[#1A1512] focus:border-[#B85D32] focus:outline-none"
                  >
                    {SRI_LANKA_PROVINCES.map((group) => (
                      <optgroup key={group.province} label={group.province}>
                        {group.districts.map((districtOption) => (
                          <option key={districtOption} value={districtOption}>
                            {districtOption}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="checkout-postal-code"
                    className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
                  >
                    Postal / Zip Code *
                  </label>
                  <input
                    id="checkout-postal-code"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={fields.postalCode}
                    onChange={(e) =>
                      updateField('postalCode', e.target.value.replace(/\D/g, '').slice(0, 6))
                    }
                    placeholder="e.g. 00700"
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 font-mono text-sm text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
                  />
                  {errors.postalCode && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4B24]">
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{errors.postalCode}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-notes"
                    className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
                  >
                    Courier Notes (Optional)
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={fields.deliveryNotes}
                    onChange={(e) => updateField('deliveryNotes', e.target.value)}
                    placeholder="Gate code or call on arrival"
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 text-sm text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="checkout-pickup-fields"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 space-y-5"
              >
                <div className="flex items-start gap-3 rounded-xl border border-[#1A1512]/12 bg-[#EDE6DA]/45 p-4 text-sm">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4B24]"
                  />
                  <div>
                    <p className="font-medium text-[#1A1512]">
                      {salonConfig.brandName} · {salonConfig.neighborhood}
                    </p>
                    <p className="mt-0.5 text-xs text-[#62564E]">
                      {salonConfig.addressLines.join(', ')} · Front courtyard parking available.
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#62564E]">
                    Preferred Collection Window
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {PICKUP_WINDOWS.map((win) => {
                      const active = fields.pickupWindow === win;
                      return (
                        <button
                          key={win}
                          type="button"
                          onClick={() => updateField('pickupWindow', win)}
                          className={`min-h-[44px] rounded-lg border px-4 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#17120F] bg-[#17120F] text-[#F5EFE6]'
                              : 'border-[#1A1512]/16 bg-[#F7F3EC] text-[#1A1512] hover:border-[#1A1512]/40'
                          }`}
                        >
                          {win}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* 4. Conditional Sample Card Form */}
        <AnimatePresence initial={false}>
          {method === 'card' && (
            <motion.section
              aria-labelledby="checkout-card-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-xl border border-[#1A1512]/15 bg-[#EDE6DA]/45"
            >
              <div className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1A1512]/12 pb-3">
                <h2
                  id="checkout-card-heading"
                  className="font-display text-lg font-semibold tracking-[-0.015em]"
                >
                  4. Sample Card Details
                </h2>
                <span className="font-mono text-xs text-[#9E4B24]">
                  3% processing fee ({formatLkr(processingFeeLkr)})
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#62564E]">
                Frontend checkout demonstration only—use sample digits below. No live card transaction is processed.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="card-name"
                    className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
                  >
                    Name on Card *
                  </label>
                  <input
                    id="card-name"
                    type="text"
                    value={fields.cardName}
                    onChange={(e) => updateField('cardName', e.target.value)}
                    placeholder="KAVINDA FERNANDO"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 text-sm text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
                  />
                  {errors.cardName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4B24]">
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{errors.cardName}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="card-number"
                    className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
                  >
                    Sample Card Number *
                  </label>
                  <input
                    id="card-number"
                    type="text"
                    inputMode="numeric"
                    value={fields.cardNumber}
                    onChange={(e) =>
                      updateField('cardNumber', formatCardNumberInput(e.target.value))
                    }
                    placeholder="4242 4242 4242 4242"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 font-mono text-sm tracking-wider text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
                  />
                  {errors.cardNumber && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4B24]">
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{errors.cardNumber}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="card-expiry"
                    className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
                  >
                    Expiry (MM/YY) *
                  </label>
                  <input
                    id="card-expiry"
                    type="text"
                    inputMode="numeric"
                    value={fields.cardExpiry}
                    onChange={(e) =>
                      updateField('cardExpiry', formatExpiryInput(e.target.value))
                    }
                    placeholder="08/29"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 font-mono text-sm text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
                  />
                  {errors.cardExpiry && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4B24]">
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{errors.cardExpiry}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="card-cvc"
                    className="block text-xs font-medium tracking-wider uppercase text-[#62564E]"
                  >
                    CVC *
                  </label>
                  <input
                    id="card-cvc"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={fields.cardCvc}
                    onChange={(e) =>
                      updateField('cardCvc', e.target.value.replace(/\D/g, '').slice(0, 4))
                    }
                    placeholder="123"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC] px-3.5 font-mono text-sm text-[#1A1512] placeholder:text-[#62564E]/60 focus:border-[#B85D32] focus:outline-none"
                  />
                  {errors.cardCvc && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E4B24]">
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{errors.cardCvc}</span>
                    </p>
                  )}
                </div>
              </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* Right Column: Sticky Live Bag Summary & Total Breakdown */}
      <aside className="lg:col-span-5">
        <div className="rounded-xl border border-[#1A1512]/15 bg-[#EDE6DA]/55 p-6 sm:p-8 lg:sticky lg:top-24">
          <div className="flex items-baseline justify-between border-b border-[#1A1512]/12 pb-4">
            <h2 className="font-display text-lg font-semibold tracking-[-0.015em]">
              Order Summary
            </h2>
            <Link
              href="/shop"
              className="text-xs font-medium text-[#9E4B24] underline underline-offset-4 hover:text-[#1A1512]"
            >
              Edit in Shop
            </Link>
          </div>

          <div className="divide-y divide-[#1A1512]/12">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-3.5 py-4">
                <img
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-16 w-20 shrink-0 rounded-xl bg-[#231B16] object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-semibold text-[#1A1512]">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#62564E]">{product.volumeLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="p-1 text-[#62564E] hover:text-[#9E4B24] cursor-pointer"
                    >
                      <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-[#1A1512]/20 bg-[#F7F3EC]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, -1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="inline-flex h-7 w-7 items-center justify-center text-[#1A1512] hover:bg-[#EDE6DA] cursor-pointer"
                      >
                        <Minus aria-hidden="true" className="h-3 w-3" />
                      </button>
                      <span className="w-7 text-center font-mono text-xs tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="inline-flex h-7 w-7 items-center justify-center text-[#1A1512] hover:bg-[#EDE6DA] cursor-pointer"
                      >
                        <Plus aria-hidden="true" className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="font-mono text-sm font-medium tabular-nums text-[#1A1512]">
                      {formatLkr(product.priceLkr * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <dl className="mt-2 space-y-2.5 border-t border-[#1A1512]/12 pt-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#62564E]">Bag Subtotal</dt>
              <dd className="font-mono tabular-nums text-[#1A1512]">
                {formatLkr(subtotalLkr)}
              </dd>
            </div>

            <div className="flex justify-between gap-4">
              <dt className="text-[#62564E]">
                {requiresDelivery ? 'Courier Delivery' : 'In-Shop Pickup (Ward Place)'}
              </dt>
              <dd className="font-mono tabular-nums text-[#1A1512]">
                {requiresDelivery
                  ? deliveryFeeLkr === 0
                    ? 'Free'
                    : formatLkr(deliveryFeeLkr)
                  : 'Free'}
              </dd>
            </div>

            <div className="flex justify-between gap-4">
              <dt className="text-[#62564E]">
                {method === 'card'
                  ? 'Card Processing Fee (3%)'
                  : 'Processing Fee'}
              </dt>
              <dd
                className={`font-mono tabular-nums ${
                  processingFeeLkr > 0 ? 'text-[#9E4B24]' : 'text-[#1A1512]'
                }`}
              >
                {processingFeeLkr > 0 ? formatLkr(processingFeeLkr) : 'LKR 0'}
              </dd>
            </div>

            <div className="flex items-baseline justify-between gap-4 border-t border-[#1A1512]/15 pt-3">
              <dt className="font-display text-base font-semibold text-[#1A1512]">
                Total
              </dt>
              <dd className="font-mono text-xl font-semibold tabular-nums text-[#1A1512]">
                {formatLkr(grandTotalLkr)}
              </dd>
            </div>
          </dl>

          {requiresDelivery && subtotalLkr < FREE_DELIVERY_THRESHOLD_LKR && (
            <p className="mt-3 text-xs text-[#62564E]">
              Free Colombo courier delivery on orders over{' '}
              <span className="font-mono tabular-nums text-[#1A1512]">
                {formatLkr(FREE_DELIVERY_THRESHOLD_LKR)}
              </span>
              .
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#B85D32] px-6 py-3 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[#9E4B24] disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                <span>Recording Demo Order…</span>
              </>
            ) : (
              <>
                <span>
                  {method === 'card'
                    ? `Complete Demo Card Order · ${formatLkr(grandTotalLkr)}`
                    : method === 'pickup'
                      ? `Reserve for Pickup · ${formatLkr(grandTotalLkr)}`
                      : `Place Cash on Delivery Order · ${formatLkr(grandTotalLkr)}`}
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </>
            )}
          </button>

          <p className="mt-3 text-center text-[11px] text-[#62564E]">
            Frontend demonstration only · No live charge or dispatch occurs.
          </p>
        </div>
      </aside>
    </form>
  );
}
