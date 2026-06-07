import { Suspense } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { VehicleCard } from '@/components/vehicle-card'
import { SearchBar } from '@/components/search-bar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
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

const BUDGET_OPTIONS = [
  { value: 'all', label: 'Any Budget' },
  { value: 'under-10l', label: 'Under ₹10L', min: 0, max: 1000000 },
  { value: '10-15l', label: '₹10L – ₹15L', min: 1000000, max: 1500000 },
  { value: '15-20l', label: '₹15L – ₹20L', min: 1500000, max: 2000000 },
  { value: '20-30l', label: '₹20L – ₹30L', min: 2000000, max: 3000000 },
  { value: 'above-30l', label: 'Above ₹30L', min: 3000000, max: 99999999 },
]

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
      <p className="mb-6 text-sm text-[#7A9AA3]">{vehicles.length} cars found</p>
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

  const activeFilters = [
    sp.brand,
    sp.body_type,
    sp.fuel_type,
    sp.transmission,
    sp.budget !== 'all' ? sp.budget : null,
    sp.q,
  ].filter(Boolean)

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-[#0A2E37]">
        {sp.brand ? `${sp.brand} Cars` : 'Browse All Cars'}
      </h1>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        <div className="w-full sm:w-64">
          <Suspense><SearchBar /></Suspense>
        </div>
        <Select defaultValue={sp.body_type ?? 'all'}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Body Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="suv">SUV</SelectItem>
            <SelectItem value="hatchback">Hatchback</SelectItem>
            <SelectItem value="sedan">Sedan</SelectItem>
            <SelectItem value="mpv">MPV</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue={sp.fuel_type ?? 'all'}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Fuel Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Fuels</SelectItem>
            <SelectItem value="petrol">Petrol</SelectItem>
            <SelectItem value="diesel">Diesel</SelectItem>
            <SelectItem value="electric">Electric</SelectItem>
            <SelectItem value="cng">CNG</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue={sp.transmission ?? 'all'}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Transmission" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Transmissions</SelectItem>
            <SelectItem value="manual">Manual</SelectItem>
            <SelectItem value="automatic">Automatic</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue={sp.budget ?? 'all'}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Budget" />
          </SelectTrigger>
          <SelectContent>
            {BUDGET_OPTIONS.map(b => (
              <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {activeFilters.length > 0 && (
          <Link href="/cars" className="flex items-center text-sm text-[#7A9AA3] hover:text-red-500">
            Clear all
          </Link>
        )}
      </div>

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
