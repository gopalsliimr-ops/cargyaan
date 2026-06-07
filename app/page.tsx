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
    <section className="mt-12">
      <h2 className="mb-6 font-display text-2xl font-bold tracking-[-0.01em] text-[#0A2E37]">Popular Right Now</h2>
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
      {/* Hero */}
      <section className="py-16 text-center">
        <DealerPromiseBadge className="mx-auto mb-8 w-fit" />
        <h1 className="font-display text-[2.75rem] font-bold leading-[1.1] tracking-[-0.02em] text-[#0A2E37] sm:text-[3.5rem]">
          Find Your Next Car.
          <br />
          <span className="text-[#0F4C5C]">One Dealer. No Spam.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#7A9AA3]">
          Browse every major brand. Shortlist what you love. Book a visit — and only one
          verified dealer will contact you.
        </p>
        <div className="mx-auto mt-8 max-w-lg">
          <Suspense>
            <SearchBar />
          </Suspense>
          <div className="mt-4 flex justify-center">
            <Link
              href="/advisor"
              className="group inline-flex items-center gap-2 rounded-full border border-[rgba(15,76,92,0.15)] bg-white px-5 py-2.5 text-sm font-medium text-[#0A2E37] shadow-sm transition-all hover:border-[#0F4C5C]/40 hover:shadow-[0_4px_12px_rgba(15,76,92,0.10)]"
            >
              <span className="text-base">✦</span>
              <span>Not sure which car? Let AI guide you</span>
              <span className="text-[#7A9AA3] transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Browse by brand */}
      <section className="mt-4">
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

      {/* Browse by type */}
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

      <Suspense fallback={
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-xl bg-[#0F4C5C]/5" />
          ))}
        </div>
      }>
        <PopularVehicles />
      </Suspense>

      {/* How it works */}
      <section className="mt-16 rounded-2xl bg-[#0F4C5C]/5 p-8">
        <h2 className="mb-8 text-center font-display text-2xl font-bold text-[#0A2E37]">How CarGyaan Works</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            { step: '1', title: 'Browse Freely', desc: 'Search every major brand. No login, no phone number, no pressure.' },
            { step: '2', title: 'Shortlist & Book', desc: 'Save cars you love. When ready, book a visit in 2 minutes.' },
            { step: '3', title: 'One Dealer Calls You', desc: "Exactly one verified dealer contacts you. Once. That's our promise." },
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
        <div className="mt-8 text-center">
          <Link href="/cars">
            <Button size="lg" className="bg-[#0F4C5C] text-white hover:bg-[#0F4C5C]/90">
              Browse Cars
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
