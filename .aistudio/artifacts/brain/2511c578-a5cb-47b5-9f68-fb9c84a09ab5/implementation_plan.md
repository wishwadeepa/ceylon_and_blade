# Ceylon & Blade — Editorial Barbershop Frontend

A multi-page, frontend-only Next.js App Router web experience for **Ceylon & Blade**, a fictional modern barbershop in Colombo, Sri Lanka. Designed with award-winning editorial restraint—combining deep espresso architectural chapters, tactile warm ivory paper ledgers, burnt copper accents, warm studio photography, and responsive GPU-composited motion choreography.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> **Confirmed Scope & Craft Revisions**
> - **Award-Winning Editorial Polish & Responsive Motion**: Elevated animation choreography across desktop and mobile—featuring multi-plane hero scroll parallax, `clip-path` editorial photography mask reveals, shared-element (`layoutId`) active navigation and step indicators, subtle ambient hero breathing, and snappy `150ms–200ms` tactile hover/press physics—all automatically tuned by breakpoint and disabled under `prefers-reduced-motion`.
> - **Framework Migration**: Migrates the workspace from Vite to **Next.js (App Router + TypeScript)** on port 3000 with dedicated routes (`/`, `/services`, `/barbers`, `/about`, `/shop`, `/contact`, and `/book`).
> - **Booking Access & Flow**: Prominent **Book Appointment** CTAs in the sticky top navigation, homepage hero, every service row, every barber profile, and contact section—all linking into the 6-step interactive booking flow (`Service(s)` → `Barber` → `Date` → `Time` → `Customer Info` → `Demo Confirmation`).
> - **Shop Experience**: Frontend-only grooming catalog in LKR with a slide-over bag drawer supporting add/remove, quantity steppers, and a demo in-shop pickup reservation summary (no checkout or payment processing).

> [!NOTE]
> All business details, Sri Lankan barber names, LKR pricing, time slots, and appointment confirmations are realistic fictional sample data for Colombo, Sri Lanka, clearly labeled as a frontend demonstration on confirmation.

---

## 1. Overview & Core Concept

- **What It Does**: Presents Ceylon & Blade across seven cohesive Next.js App Router pages—Home, Services, Barbers, About, Shop, Contact, and Book—driven by a centralized, CMS-ready TypeScript content and theme configuration layer so salon details, hero media, services, barbers, and products can be connected to an API later without refactoring UI components.
- **Target Audience**: Discerning grooming clients in Colombo seeking bespoke haircuts, hot-towel straight-razor work, and small-batch apothecary goods in an uncluttered, tactile digital space.
- **Key Value**: Delivers flagship hospitality-grade design craft—measured pacing, generous negative space, crisp typographic authority, and seamless booking continuity across every page.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Flagship Entry to Booking (`/`, `/services`, `/barbers` → `/book`)**:
   - Visitors open onto a full-viewport dark espresso hero featuring warm studio photography of a barber's hands finishing a tapered cut with electric clippers.
   - Clicking **Book Appointment** in the navigation bar, hero, any service row (`/book?service=...`), or any barber profile (`/book?barber=...`) navigates directly into the 6-step booking flow with choices pre-selected.
2. **6-Step Interactive Booking Flow (`/book`)**:
   - **Step 1 — Select Services**: Multi-select services across Haircuts, Beard & Shave, and Rituals with live duration and tabular LKR totals.
   - **Step 2 — Choose Barber**: Select a Sri Lankan master barber or `"Any available barber."`
   - **Step 3 — Select Date**: Choose from upcoming open dates reflecting Colombo operating hours.
   - **Step 4 — Select Time Slot**: Pick an available morning, afternoon, or evening time slot with clear selected, unavailable, and focus states.
   - **Step 5 — Customer Info**: Enter full name, phone number, and email with inline field-level validation and preserved state across navigation.
   - **Step 6 — Review & Demo Confirmation**: Review full summary, jump back to edit any prior step, and confirm to render a clearly labeled **Demo Appointment Confirmation** receipt.
3. **Grooming Catalog & Bag Drawer (`/shop`)**:
   - Visitors filter or browse small-batch pomades, cedarwood beard oils, horn combs, and tonics priced in LKR, add items with instant visual feedback, and adjust quantities inside a smooth slide-over bag drawer.
4. **Story & Colombo Studio Details (`/about`, `/contact`)**:
   - Editorial narrative paired with portrait/interior photography, opening hours, tappable mobile phone/WhatsApp/email links, and a Cinnamon Gardens / Colombo 03 location card with external map link.

### Visual Identity & Theme
- **Aesthetic Direction**: *Architectural Barbershop Editorial* — calm authority built on hairline `1px` rules, deliberate asymmetry, large typographic contrast, and warm studio photography. Strictly free of barber-pole clichés, excessive gold, decorative display scripts, glassmorphism, floating blobs, and pill-badge clutter.
- **Color Palette & Mood (60-30-10 Discipline)**:
  - `--bg-ivory` (`#F7F3EC`) & `--surface-paper` (`#EDE6DA`): Warm ivory paper canvas for readable editorial sections, service ledgers, and booking flows.
  - `--bg-espresso` (`#17120F`) & `--surface-roast` (`#231B16`): Deep espresso coffee grounds for the hero, craft spotlight bands, and footer.
  - `--accent-copper` (`#B85D32` / hover `#9E4B24`): Restrained burnt copper reserved strictly for primary booking actions, active progress indicators, and fine editorial accents.
  - `--ink-primary` (`#1A1512` on ivory, `#F5EFE6` on espresso) & `--ink-muted` (`#655A52` on ivory, `#C2B8AE` on espresso): High-contrast WCAG AA+ pairings.
- **Typography & Hierarchy (2+1 System)**:
  - *Headings & Display*: **Plus Jakarta Sans** (`clamp(2.35rem, 4.8vw, 4.25rem)` hero display, `-0.03em` tight tracking, `text-wrap: balance`, weights 500–700).
  - *Body Prose*: **DM Sans** (`15px–16px`, `1.65` line-height, `65ch` measure).
  - *Pricing, Durations & Time Slots*: **JetBrains Mono** with `tabular-nums` for precision ledger alignment.

### Responsive Animation & "Wow Factor" Choreography
- **Hero Multi-Plane Parallax**:
  - Uses GPU-composited `transform` (`translate3d` / `scale`) via `motion` (`useScroll` + `useTransform`) across three layers: (1) warm studio clipper photograph with subtle ambient drift and dark espresso gradient scrim, (2) oversized ivory **`C`** and **`B`** architectural letterforms (`aria-hidden="true"`), and (3) crisp HTML headline, `"Colombo, Sri Lanka"` kicker, and `"Book Appointment"` CTA.
  - **Responsive Tuning**: Full differential parallax runs on tablet/desktop (`>=768px`); on smaller screens, parallax smoothly disables, the photo crops cleanly around the barber's hands, and the `C`/`B` forms settle cleanly into edge framing without obstructing text or actions.
- **Editorial Mask & Section Reveals**:
  - Below-the-fold photography uses smooth `clip-path` vertical shutter reveals paired with a subtle `1.04 → 1.0` settle, while editorial headings and service rows reveal via short `opacity` + `14px` vertical `transform` sequences (`cubic-bezier(0.16, 1, 0.3, 1)`).
  - Critical content and CTAs remain immediately reachable in the DOM without waiting for scroll completion.
- **Shared-Layout (`layoutId`) Precision**:
  - Active navigation link underline indicator glides smoothly between routes; category tabs in `/services` and `/shop` slide cleanly; the 6-step booking progress bar transitions fluidly between steps while preserving entered form state.
- **Tactile Micro-Interactions (`<=200ms`)**:
  - Copper hairline sweeps on service ledger hover/focus, soft portrait framing shifts on barber cards, `scale(0.985)` tactile press feedback on primary buttons, and crisp `focus-visible` outlines.
- **Accessibility & Reduced Motion**:
  - `useReducedMotion` and `@media (prefers-reduced-motion: reduce)` immediately disable parallax, ambient media drift, and shutter reveals while keeping instant focus and state clarity.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Next.js App Router Migration**:
  - *Chosen Approach*: Replace Vite scaffolding with Next.js App Router (`next`, `react`, `react-dom`, Tailwind CSS v4) running on port 3000 with route-level metadata and shared layout providers.
  - *Why*: Fulfills the explicit Next.js App Router requirement, provides native multi-page navigation (`next/link`, `usePathname`, `useSearchParams`), and creates clean separation between pages and reusable components.
  - *Alternatives Considered*: Keeping Vite with client-side routing, which would diverge from the requested App Router architecture.
- **Decision 2 — Compositor-Only Motion Budget**:
  - *Chosen Approach*: Restrict all scroll, hover, and page-reveal animations strictly to GPU-composited `transform`, `opacity`, and `clip-path` properties, gated by viewport breakpoint and `prefers-reduced-motion`.
  - *Why*: Achieves fluid 60fps editorial polish ("wow factor") on both desktop and mobile without layout thrashing, CLS shifts, or sluggish inputs.
  - *Alternatives Considered*: Heavy JS scroll-jacking or continuous blur animations, which hurt mobile responsiveness and accessibility.
- **Decision 3 — Centralized Content & Theme Configuration**:
  - *Chosen Approach*: Store hero configuration, salon hours, Colombo contact info, services, barbers, products, and theme variables in dedicated typed config modules.
  - *Why*: Guarantees any copy, media asset, LKR rate, or barber roster can be swapped or wired to a backend CMS/API cleanly in the future.
  - *Alternatives Considered*: Scattering copy and pricing inside individual page components.

---

## 4. Technical Architecture & Data Strategy

### Architecture & Component Diagram

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                      Central Content & Config Layer                       │
│   Site & Hero Config · Theme Tokens · Services · Barbers · Shop · Hours   │
└──────────────────────────────┬────────────────────────────────────────────┘
                               │ typed props & selectors
                               ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                    Shared App Shell & Motion Providers                    │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌───────────────────┐  │
│  │  Sticky SiteHeader  │  │  Local Shop Bag     │  │    SiteFooter     │  │
│  │  (3-zone + mobile)  │  │  Context & Drawer   │  │ (Colombo studio)  │  │
│  └─────────────────────┘  └─────────────────────┘  └───────────────────┘  │
└──────────────────────────────┬────────────────────────────────────────────┘
                               │ Next.js App Router
        ┌──────────────────────┼──────────────────────┬────────────────┐
        ▼                      ▼                      ▼                ▼
┌───────────────┐    ┌──────────────────┐   ┌──────────────────┐  ┌──────────┐
│   Home (/)    │    │ Services/Barbers │   │ About / Shop /   │  │  Booking │
│ Parallax Hero │    │  Category Filter │   │ Contact Pages    │  │ (/book)  │
│ + Editorial   │    │  + Deep Links    │   │ + Local Bag UI   │  │ 6 Steps  │
└───────────────┘    └──────────────────┘   └──────────────────┘  └──────────┘
```

### Data Model & State
- **Salon & Hero Configuration**: Brand metadata, `"Colombo, Sri Lanka"` location label, configurable hero headline/subtext/CTA/media/positioning, opening hours, tappable phone/WhatsApp/email, and Colombo 03 map link.
- **Service Entity**: `id`, `slug`, `category` (`Haircuts` | `Beard & Shave` | `Grooming Rituals`), `name`, `description`, `durationMinutes`, `priceLkr`, `featured`.
- **Barber Entity**: `id`, `slug`, `name` (Sri Lankan names), `role`, `yearsExperience`, `specialties`, `bio`, `portraitUrl`, `workingDays`.
- **Product Entity**: `id`, `slug`, `category`, `name`, `volumeLabel`, `description`, `priceLkr`, `imageUrl`, `inStock`.
- **Booking Wizard State**: `step` (`1..6`), `selectedServiceIds[]`, `selectedBarberId` (`"any"` or barber ID), `selectedDate`, `selectedTimeSlot`, `customer` (`name`, `phone`, `email`, `notes`), `fieldErrors`, and generated demo confirmation reference.
- **Shop Bag State**: `items[]` (`productId`, `quantity`), `isDrawerOpen`, and `reservationSubmitted` demo confirmation toggle.

### Interactive Component & State Mapping
- **Site Header & Mobile Drawer**: Displays 3 clean zones (`Ceylon & Blade` wordmark — 6 nav links with `layoutId` active indicator — `Book Appointment` CTA + bag badge when items > 0); on mobile, opens a crisp full-height accessible drawer with `Escape` handling and keeps sticky header height well within 15% of mobile viewport.
- **Parallax Hero Component**: Renders configurable full-bleed warm studio photography/poster + optional subtle ambient motion, layered `C` and `B` letterforms, espresso contrast scrim, and primary `"Book Appointment"` CTA; gracefully simplifies on `<768px` and reduced motion.
- **Reusable Editorial Primitives**: `SectionHeading`, `RevealBlock`, `EditorialMedia` (`clip-path` image mask reveal + fallback styling), `ActionButton`, `ServiceRow` (links to `/book?service=...`), `BarberCard` (links to `/book?barber=...`), and `ProductCard` (updates local Bag state + opens subtle confirmation feedback).
- **6-Step Booking Flow**: Hydrates pre-selected `service` or `barber` query params on load, validates each step before advancing, preserves all entered customer inputs when stepping backward or jumping to earlier steps to edit, shows live duration + LKR total in `tabular-nums`, and ends on a clearly labeled **Demo Appointment Confirmation** screen.
