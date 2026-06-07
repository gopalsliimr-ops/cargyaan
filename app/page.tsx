import Link from 'next/link'
import { Suspense } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
      <h2 className="mb-6 font-display text-2xl font-bold text-[#0A2E37]">Popular Right Now</h2>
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
      <section className="py-12 text-center">
        <DealerPromiseBadge className="mx-auto mb-6 w-fit" />
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#0A2E37] sm:text-5xl">
          Find Your Next Car.
          <br />
          <span className="text-[#0F4C5C]">One Dealer. No Spam.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-[#7A9AA3]">
          Browse every major brand. Shortlist what you love. Book a visit — and only one
          verified dealer will contact you.
        </p>
        <div className="mx-auto mt-8 max-w-lg">
          <Suspense>
            <SearchBar />
          </Suspense>
          <p className="mt-4 text-sm text-[#7A9AA3]">
            Not sure which car?{' '}
            <Link href="/advisor" className="font-medium text-[#0F4C5C] underline underline-offset-2 hover:text-[#F4845F] transition-colors">
              Let AI guide you →
            </Link>
          </p>
        </div>
      </section>

      {/* Browse by brand */}
      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-[#0A2E37]">Browse by Brand</h2>
        <div className="flex flex-wrap gap-2">
          {BRANDS.map(brand => (
            <Link key={brand} href={`/cars?brand=${brand}`}>
              <Badge
                variant="outline"
                className="cursor-pointer border-[#0F4C5C]/20 px-4 py-2 text-sm text-[#0A2E37] hover:bg-[#0F4C5C]/5 hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
              >
                {brand}
              </Badge>
            </Link>
          ))}
        </div>
      </section>

      {/* Browse by type */}
      <section className="mt-6">
        <h2 className="mb-4 text-lg font-semibold text-[#0A2E37]">Browse by Type</h2>
        <div className="flex flex-wrap gap-2">
          {BODY_TYPES.map(type => (
            <Link key={type} href={`/cars?body_type=${type.toLowerCase()}`}>
              <Badge
                variant="outline"
                className="cursor-pointer border-[#0F4C5C]/20 px-4 py-2 text-sm text-[#0A2E37] hover:bg-[#0F4C5C]/5 hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
              >
                {type}
              </Badge>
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
