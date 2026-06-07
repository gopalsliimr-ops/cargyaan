import Link from 'next/link'
import { Suspense } from 'react'
import { Button } from '@/components/ui/button'
import { VehicleCard } from '@/components/vehicle-card'
import { DealerPromiseBadge } from '@/components/dealer-promise-badge'
import { SearchBar } from '@/components/search-bar'
import { createClient } from '@/lib/supabase/server'
import type { Vehicle } from '@/types'

const BRANDS = ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Kia', 'Toyota', 'Honda', 'MG', 'Volkswagen', 'Skoda']
const BODY_TYPES = ['SUV', 'Hatchback', 'Sedan', 'MPV']

async function PopularVehicles() {
  const supabase = await createClient()
  const { data: vehicles } = await supabase
    .from('vehicles')
    .select('*')
    .eq('is_popular', true)
    .limit(8)

  if (!vehicles?.length) return null

  return (
    <section className="mt-16">
      <h2 className="mb-6 font-display text-2xl font-bold tracking-[-0.01em] text-[#0A2E37]">
        Popular Right Now
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(vehicles as Vehicle[]).map(v => (
          <VehicleCard key={v.id} vehicle={v} />
        ))}
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <div>

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="py-20 text-center">
        <div className="animate-fade-up">
          <DealerPromiseBadge className="mx-auto mb-8 w-fit" />
        </div>

        <h1
          className="animate-fade-up font-display text-[3.5rem] font-bold leading-[1.0] tracking-[-0.04em] text-[#0A2E37] sm:text-[4.75rem]"
          style={{ animationDelay: '80ms' }}
        >
          Find Your Next Car.
          <br />
          <span className="text-[#0F4C5C]">One Dealer. No Spam.</span>
        </h1>

        <p
          className="animate-fade-up mx-auto mt-6 max-w-lg text-lg leading-relaxed text-[#7A9AA3]"
          style={{ animationDelay: '160ms' }}
        >
          Browse every major brand. Shortlist what you love. Book a visit — and
          only one verified dealer will contact you.
        </p>

        <div
          className="animate-fade-up mx-auto mt-8 max-w-lg"
          style={{ animationDelay: '240ms' }}
        >
          <Suspense><SearchBar /></Suspense>
        </div>

        <div
          className="animate-fade-up mt-5 flex items-center justify-center gap-3"
          style={{ animationDelay: '320ms' }}
        >
          <Link href="/cars">
            <Button
              variant="outline"
              className="rounded-full border-[rgba(15,76,92,0.20)] text-[#0A2E37] hover:bg-[#0F4C5C]/5"
            >
              Browse Cars
            </Button>
          </Link>
          <Link href="/advisor">
            <Button className="rounded-full bg-[#F4845F] px-6 font-semibold text-[#0A2E37] hover:bg-[#E8673D] hover:text-[#0A2E37]">
              ✦ Try AI Advisor →
            </Button>
          </Link>
        </div>
      </section>

      {/* ── Browse Filters ───────────────────────────────────────────────────── */}
      <section className="mt-2">
        <h2 className="mb-4 font-display text-xl font-semibold text-[#0A2E37]">Browse by Brand</h2>
        <div className="flex flex-wrap gap-2">
          {BRANDS.map(brand => (
            <Link key={brand} href={`/cars?brand=${brand}`}>
              <span className="inline-block cursor-pointer rounded-full border border-[rgba(15,76,92,0.15)] bg-white px-4 py-1.5 text-sm font-medium text-[#0A2E37] transition-all hover:border-[#0F4C5C] hover:bg-[#0F4C5C]/5 hover:text-[#0F4C5C]">
                {brand}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-4 font-display text-xl font-semibold text-[#0A2E37]">Browse by Type</h2>
        <div className="flex flex-wrap gap-2">
          {BODY_TYPES.map(type => (
            <Link key={type} href={`/cars?body_type=${type.toLowerCase()}`}>
              <span className="inline-block cursor-pointer rounded-full border border-[rgba(15,76,92,0.15)] bg-white px-4 py-1.5 text-sm font-medium text-[#0A2E37] transition-all hover:border-[#0F4C5C] hover:bg-[#0F4C5C]/5 hover:text-[#0F4C5C]">
                {type}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Trust Strip ──────────────────────────────────────────────────────── */}
      <section className="mt-14 border-y border-[rgba(15,76,92,0.08)] py-10">
        <p className="mb-6 text-center text-[11px] font-bold uppercase tracking-[0.15em] text-[#7A9AA3]">
          All major brands · One verified dealer · No spam calls
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {BRANDS.map(brand => (
            <span key={brand} className="text-sm font-semibold text-[#0A2E37]/30">
              {brand}
            </span>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-md border-t border-[rgba(15,76,92,0.08)] pt-8 text-center">
          <p className="font-display text-xl italic leading-snug text-[#0A2E37]/75">
            "Got one call, bought the car.<br />No drama whatsoever."
          </p>
          <p className="mt-3 text-xs text-[#7A9AA3]">
            — Rahul S., Pune · Booked a Hyundai Creta
          </p>
        </div>
      </section>

      {/* ── Popular Cars ─────────────────────────────────────────────────────── */}
      <Suspense fallback={
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-xl bg-[#0F4C5C]/5" />
          ))}
        </div>
      }>
        <PopularVehicles />
      </Suspense>

      {/* ── How It Works ─────────────────────────────────────────────────────── */}
      <section className="mt-20">
        {/* Pullquote */}
        <div className="mb-12 text-center">
          <p className="font-display text-[2rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0A2E37] sm:text-[2.5rem]">
            "Exactly one verified dealer<br className="hidden sm:block" /> contacts you. Once."
          </p>
          <p className="mt-3 text-sm text-[#7A9AA3]">That's the CarGyaan promise. Not a marketing line — a hard rule.</p>
        </div>

        <div className="rounded-2xl bg-[#0F4C5C]/5 p-8">
          <h2 className="mb-8 text-center font-display text-2xl font-bold text-[#0A2E37]">
            How CarGyaan Works
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { step: '1', title: 'Browse Freely', desc: 'Search every major brand. No login, no phone number, no pressure.' },
              { step: '2', title: 'Shortlist & Book', desc: 'Save cars you love. When ready, book a visit in 2 minutes.' },
              { step: '3', title: 'One Dealer Calls', desc: "Exactly one verified dealer contacts you. Once. That's our promise." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#0F4C5C] text-xl font-bold text-white">
                  {step}
                </div>
                <h3 className="mb-2 font-semibold text-[#0A2E37]">{title}</h3>
                <p className="text-sm text-[#7A9AA3]">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href="/advisor">
              <Button className="rounded-full bg-[#F4845F] px-6 font-semibold text-[#0A2E37] hover:bg-[#E8673D] hover:text-[#0A2E37]">
                ✦ Try AI Advisor
              </Button>
            </Link>
            <Link href="/cars">
              <Button variant="outline" className="rounded-full border-[rgba(15,76,92,0.20)] text-[#0A2E37] hover:bg-[#0F4C5C]/5">
                Browse Cars
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
