import { Suspense } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { VehicleCard } from '@/components/vehicle-card'
import { CarsFilters } from '@/components/cars-filters'
import { BUDGET_OPTIONS } from '@/lib/utils'
import type { Vehicle } from '@/types'

interface PageProps {
  searchParams: Promise<{
    brand?: string
    body_type?: string
    fuel_type?: string
    transmission?: string
    budget?: string
    q?: string
  }>
}

async function VehicleResults({ sp }: { sp: Awaited<PageProps['searchParams']> }) {
  const supabase = await createClient()
  let query = supabase.from('vehicles').select('*').order('is_popular', { ascending: false })

  if (sp.brand) query = query.ilike('brand', sp.brand)
  if (sp.body_type) query = query.eq('body_type', sp.body_type)
  if (sp.fuel_type) query = query.eq('fuel_type', sp.fuel_type)
  if (sp.transmission) query = query.eq('transmission', sp.transmission)
  if (sp.q) query = query.or(`brand.ilike.%${sp.q}%,model.ilike.%${sp.q}%`)

  const budget = BUDGET_OPTIONS.find(b => b.value === sp.budget)
  if (budget && budget.value !== 'all' && 'min' in budget) {
    query = query.gte('price_ex_showroom', budget.min).lte('price_ex_showroom', budget.max)
  }

  const { data: vehicles, error } = await query.limit(50)

  if (error) return <p className="text-red-500">Failed to load vehicles.</p>

  if (!vehicles?.length) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg text-[#7A9AA3]">No vehicles match your filters.</p>
        <Link href="/cars" className="mt-4 inline-block text-[#0F4C5C] hover:underline">
          Clear filters
        </Link>
      </div>
    )
  }

  return (
    <>
      <p className="mb-6 text-sm font-medium text-[#4A6670]">{vehicles.length} cars found</p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {(vehicles as Vehicle[]).map(v => (
          <VehicleCard key={v.id} vehicle={v} />
        ))}
      </div>
    </>
  )
}

export default async function CarsPage({ searchParams }: PageProps) {
  const sp = await searchParams

  return (
    <div>
      <h1 className="mb-6 font-display text-3xl font-bold tracking-[-0.01em] text-[#0A2E37]">
        {sp.brand ? `${sp.brand} Cars` : 'Browse All Cars'}
      </h1>

      <Suspense fallback={<div className="mb-8 h-10" />}>
        <CarsFilters />
      </Suspense>

      <Suspense fallback={
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-xl bg-[#0F4C5C]/5" />
          ))}
        </div>
      }>
        <VehicleResults sp={sp} />
      </Suspense>
    </div>
  )
}
