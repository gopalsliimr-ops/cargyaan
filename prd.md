# CarGyaan — Product Requirements Document
**Version:** 1.0 · **Date:** 2026-06-06 · **Author:** Gopal Singh Lora  
**Status:** Approved for MVP build · **Launch city:** Pune

---

## One-Line Brief

CarGyaan connects new car buyers with a single, pre-assigned dealer — no spam, no pressure, one verified meeting.

---

## 1. Problem Statement

### The Buyer Problem
New car buyers in India face a broken journey. The moment they submit an enquiry on any existing platform, 5–10 dealer salespeople call them within hours. There is no personalised experience, no respect for the buyer's timeline, and no way to browse at their own pace without being hunted down.

Key pain points validated from public forums (Reddit India, TeamBHP, CarDekho reviews):
- **Information overload** — buyers don't know how to evaluate cars objectively; platforms dump specs, not guidance
- **Lead spam** — a single form submission triggers calls from multiple competing dealers selling the same car
- **Dealer pressure** — showroom visits feel adversarial; buyers are pushed toward variants and add-ons they don't need
- **"Just browsing" is not respected** — platforms treat every visit as a hot lead; buyers who are 3–6 months away from buying have no safe space
- **Trust gap** — no credible signal on which dealer to trust; all dealers look the same on existing platforms
- **No continuity** — buyers research across sessions but platforms have no memory of their journey

### The Dealer Problem
- **Low-quality leads** — dealers pay per lead but most are cold; conversion rate is 3–5%
- **Lead duplication** — the same buyer appears across multiple dealer inboxes simultaneously
- **No buyer context** — dealers receive a phone number, nothing else; the first call is always cold
- **Wasted floor time** — salespeople spend hours following up on leads that were never serious

### The Structural Cause
Cardekho and Carwale's revenue model requires selling each lead to multiple dealers. This structurally cannot change — spam is their product. CarGyaan's per-verified-meeting model makes spam structurally impossible: only one dealer is assigned per brand per city, so there is no one else to sell the lead to.

---

## 2. Solution

A two-sided platform where:
- Buyers browse, shortlist, and book a free showroom visit at their own pace
- One dealer per brand per city is assigned automatically — no buyer ever gets two calls for the same car
- The dealer receives buyer intent data (shortlisted models, budget, timeline) before the meeting
- CarGyaan charges the dealer only when the meeting is confirmed — not per lead

**Core brand promise:** One dealer. No spam. Ever.

---

## 3. Target Users

### Primary — The New Car Buyer

**Profile:** Urban Indian, 25–45, household income ₹8L+, first or second car purchase, researching for 2–6 months before buying.

**Device:** 70%+ mobile. Researches on phone during commute. May switch to desktop for deeper comparison.

**Mental model when they arrive:** Cautious. They've been burned by lead spam before. They want to look, not be found.

**What they need to feel:** Safe to browse. Respected as an intelligent adult. Guided, not sold to.

**Jobs to be done:**
1. Understand which car is right for my life (segment, budget, use case)
2. Compare 2–3 shortlisted options without sales pressure
3. Book a showroom visit when I'm ready — on my terms

### Secondary — The Dealer Principal / Sales Manager

**Profile:** Authorised dealership, 1–3 locations in a city, handles 50–200 new car enquiries per month.

**Pain today:** Paying ₹800–2000 per lead on Cardekho with <5% conversion. Salespeople demoralised by cold-calling.

**What they want:** Fewer, better enquiries. Buyers who have already shortlisted a specific model and are ready to visit.

**Jobs to be done:**
1. Receive pre-qualified buyer details with intent context before calling
2. Confirm the meeting slot and prepare for the visit
3. Track which meetings came from CarGyaan for billing purposes

---

## 4. Metrics

### North Star Metric
**Verified dealer meetings booked per month**

A "verified meeting" = buyer booked a slot + dealer confirmed the appointment. This is the moment both sides got value. It is the only metric that proves the platform worked.

### Input Metrics (what moves the north star)
| Metric | Why it matters |
|---|---|
| Vehicle detail page views | Measures buyer discovery — are people finding cars? |
| Shortlist saves | Measures intent — are buyers moving from browse to consider? |
| Booking form starts | Measures commitment — are buyers ready to take action? |
| Booking completions | Measures conversion — does the form complete friction-free? |
| Dealer confirmation rate | Measures supply quality — are dealers showing up? |
| Active dealers onboarded (Pune) | Measures supply coverage — can we cover all brands? |
| AI Advisor completion rate | Measures advisor usefulness — do users finish all 6 questions? |
| Advisor → booking conversion | Measures advisor quality — do AI recommendations lead to bookings? |

### Guardrail Metrics (must never break)
| Metric | Threshold | Reason |
|---|---|---|
| Spam complaints per 100 bookings | 0 | The entire brand promise fails if this is non-zero |
| Calls per booking | Max 1 | One dealer means one call. Two calls = system failure. |
| Dealer first-contact time | < 24 hours | Buyer intent decays fast. Slow response = lost trust. |
| Booking abandonment after phone entry | < 30% | Phone entry is the commitment moment. High drop = friction or fear. |
| Dealer cancellation rate | < 15% | High cancellations destroy buyer trust in the platform. |

---

## 5. MVP Scope — Pune Launch

### In Scope

**Buyer Side**
- Vehicle catalogue: search, filter (segment, brand, budget, fuel type, transmission type), sort
- Vehicle detail page: specs, price breakdown (ex-showroom + RTO + insurance + misc = on-road price), imagery, DealerPromiseBadge
- Shortlist: save cars (localStorage, no login required until booking)
- Slot booking: name, phone, preferred date/time, city — triggers one-dealer assignment
- Booking confirmation page: dealer name, contact number, slot details
- Waitlist: cities with no dealer coverage → collect email, show honest message
- Empty states, error states, loading skeletons on all data-fetching surfaces
- **AI Car Advisor** (`/advisor`): 6-question fixed flow → rule-based DB filtering → Gemini Flash generates personalised explanation for 3 ranked recommendations. Entry points: homepage hero CTA + nav link. Answers and results persisted in localStorage across sessions.

**Operator / Admin Side**
- Admin bookings view (`/admin/bookings`): operator (founder) sees all bookings with full buyer and dealer details
- Operator manually calls the assigned dealer to share the buyer's details and confirm the meeting for the first 50 bookings
- Status tracking: pending → confirmed → visited → no_show
- Protected by a secret query param (no auth UI for MVP)

> Dealer-facing dashboard (login, notifications, confirm/reschedule UI) is Phase 2. For Pune launch, the founder manages the connection between buyer and dealer directly. This is intentional — it keeps the loop tight and surfaces product gaps faster.

**Platform / Backend**
- One-dealer-per-brand-per-city enforcement at API level (`selectDealer()` pure function)
- Supabase RLS: dealers can only see their own bookings; buyers cannot access dealer data
- Seed data: 30 vehicles (10 brands) with full on-road cost breakdown, 10 Pune dealers
- Conventional commits, Zod validation on all API inputs, parameterised queries only

### Out of Scope for MVP
- Payment processing (dealer billing is manual for first 90 days — invoice-based)
- Reviews and ratings
- EMI / loan calculator
- Insurance or accessories cross-sell (Phase 2 — data flywheel activation)
- Mobile app (PWA-ready but no native app)
- Multi-language support
- Multi-city simultaneous launch (city 2 unlocks after Pune proves the model)
- Buyer accounts / login (shortlist is localStorage until booking)
- Live chat or in-app messaging between buyer and dealer

---

## 6. User Stories

### Buyer Stories

**Discovery**
- As a buyer, I can browse all cars by segment (hatchback, SUV, sedan, etc.) so I can explore without knowing the brand upfront
- As a buyer, I can filter by budget (ex-showroom price range) so I only see what I can afford
- As a buyer, I can filter by fuel type and transmission type so I find the right variant for my use case
- As a confused buyer, I can use the AI Advisor to answer 6 plain-language questions about my life (budget, family size, usage pattern, priorities) and get 3 personalised car recommendations with explanations written for my specific situation
- As a returning buyer, my AI Advisor answers and recommendations are remembered so I don't repeat the flow every visit
- As a buyer whose needs don't match any exact car, I receive an honest explanation of the tradeoff and the 2-3 nearest alternatives

**Evaluation**
- As a buyer, I can view a vehicle detail page with full specs, on-road price breakdown (ex-showroom + RTO + insurance + misc charges), and imagery so I can evaluate total cost of ownership
- As a buyer, I can save a car to my shortlist so I can compare 2–3 options before deciding
- As a buyer, I can see the DealerPromiseBadge on every detail page so I understand the no-spam guarantee before I give my number

**Commitment**
- As a buyer, I can book a free showroom visit by providing my name, phone, preferred slot, and optionally my email so I can see the car in person
- As a buyer, I receive one dealer's contact details on the confirmation page so I know exactly who will call me
- As a buyer in an uncovered city, I can join a waitlist so I'm notified when CarGyaan launches there

**Trust**
- As a buyer, I am contacted by exactly one dealer after booking — never more
- As a buyer, I can see the brand promise ("One dealer. No spam. Ever.") on the hero, detail page, and booking form so it is reinforced at every step

### Operator Stories (MVP — Founder-Led)

- As the operator, I can see all bookings with buyer name, phone, city, car of interest, budget, and assigned dealer
- As the operator, I can track each booking's status (pending → confirmed → visited → no_show)
- As the operator, I contact the assigned dealer directly with the buyer's details to arrange the meeting

---

## 7. Non-Functional Requirements

| Requirement | Target |
|---|---|
| SEO | All car pages have `<title>`, `<meta description>`, and `og:image`. Minimum for organic discovery. |
| Page load time | < 2 seconds on 4G (mobile first) |
| Booking API response time | < 500ms |
| Uptime | 99.5% (Vercel + Supabase SLA) |
| Mobile-first | All layouts designed for 375px viewport first |
| Accessibility | WCAG AA on all buyer-facing surfaces |
| Data privacy | Phone numbers stored in Supabase, never exposed in client-side code, RLS enforced |
| Security | Parameterised queries only, Zod validation on all inputs, no `any` in TypeScript |

---

## 8. Launch Criteria — "Ready for City 2"

Before expanding beyond Pune, all of the following must be true:

- [ ] Minimum 5 verified meetings completed (real buyers, real dealers, real visits)
- [ ] Zero spam complaints
- [ ] Dealer confirmation rate ≥ 80%
- [ ] Booking-to-meeting show-up rate ≥ 60%
- [ ] At least 2 dealers willing to pay for the next month unprompted
- [ ] At least 1 buyer who found CarGyaan organically (not via founder network)

---

## 9. Open Questions (Resolved Before Build)

| Question | Decision |
|---|---|
| Will buyers need an account to shortlist? | No. localStorage until booking. Login optional post-booking. |
| Is email mandatory at booking? | Optional. Name + phone + city + slot are required. Email asked but not blocked on. Reduces friction. |
| How does dealer billing work in MVP? | Manual invoice. No in-app payment. Revisit at 50 meetings/month. |
| What happens if a dealer doesn't respond in 24 hours? | Founder calls the dealer directly. Booking escalated manually. Automated fallback in Phase 2. |
| Can a buyer book multiple cars from different brands? | Yes. Each booking triggers a separate dealer assignment per brand. |
| What is the dealer onboarding process? | Offline. Founder-led. Dealer signs a one-pager agreement, gets admin view access manually. |
| What happens to waitlisted buyers when a city launches? | Founder manually emails waitlisted buyers for that city. No automated trigger for MVP. |

---

## 10. Phase 2 Signals (Not Now — But Watch For)

These are explicitly out of scope for MVP but inform architecture decisions:

- **Car loan distribution** — CarGyaan has buyer intent + income signal. DSA partnership with 1-2 lenders when volume justifies.
- **Insurance cross-sell** — Post-purchase moment. Triggered after booking confirmation.
- **Accessories and EW** — Dealer upsell layer. Revenue share model.
- **Verified reviews** — Only buyers who completed a visit can leave a review. Solves fake review problem on existing platforms.
- **Pan India scale** — Same model, new cities. Dealer onboarding playbook built from Pune learnings.
