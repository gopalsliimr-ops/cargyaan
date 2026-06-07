'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { VehicleCard } from '@/components/vehicle-card'
import { useShortlist } from '@/hooks/use-shortlist'
import { createClient } from '@/lib/supabase/client'
import type { Vehicle } from '@/types'

export default function ShortlistPage() {
  const { ids } = useShortlist()
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!ids.length) { setLoading(false); return }
    const supabase = createClient()
    supabase
      .from('vehicles')
      .select('*')
      .in('id', ids)
      .then(({ data }) => {
        setVehicles((data as Vehicle[]) ?? [])
        setLoading(false)
      })
  }, [ids])

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-xl bg-[#0F4C5C]/5" />
        ))}
      </div>
    )
  }

  if (!ids.length) {
    return (
      <div className="py-16 text-center">
        <h1 className="mb-4 font-display text-2xl font-bold text-[#0A2E37]">Your Shortlist</h1>
        <p className="text-[#7A9AA3]">You haven't saved any cars yet.</p>
        <Link href="/cars" className="mt-6 inline-block">
          <Button className="bg-[#0F4C5C] text-white hover:bg-[#0F4C5C]/90">Browse Cars</Button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="mb-2 font-display text-2xl font-bold text-[#0A2E37]">Your Shortlist</h1>
      <p className="mb-8 text-sm text-[#7A9AA3]">{vehicles.length} car{vehicles.length !== 1 ? 's' : ''} saved</p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.map(v => (
          <VehicleCard key={v.id} vehicle={v} />
        ))}
      </div>
    </div>
  )
}
