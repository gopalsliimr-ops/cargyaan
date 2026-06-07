import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { BookingForm } from '@/components/booking-form'
import { formatPrice } from '@/lib/utils'
import type { Vehicle } from '@/types'

interface PageProps {
  params: Promise<{ vehicleId: string }>
}

export default async function BookPage({ params }: PageProps) {
  const { vehicleId } = await params
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('id', vehicleId)
    .single()

  if (error || !data) notFound()
  const vehicle = data as Vehicle

  return (
    <div className="mx-auto max-w-lg">
      {/* Vehicle summary */}
      <div className="mb-8 rounded-xl border border-[#0F4C5C]/20 bg-white p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-[#7A9AA3]">{vehicle.brand}</p>
        <h2 className="font-semibold text-[#0A2E37]">
          {vehicle.model} <span className="font-normal text-[#7A9AA3]">{vehicle.variant}</span>
        </h2>
        <p className="mt-1 font-display text-lg font-bold text-[#0A2E37]">
          {formatPrice(vehicle.price_ex_showroom)}
          <span className="ml-1 text-xs font-normal text-[#7A9AA3]">ex-showroom</span>
        </p>
      </div>

      <h1 className="mb-2 font-display text-2xl font-bold text-[#0A2E37]">Book a Free Visit</h1>
      <p className="mb-6 text-sm text-[#7A9AA3]">
        Fill in your details. One verified dealer will contact you to confirm the visit.
      </p>

      <BookingForm vehicle={vehicle} />
    </div>
  )
}
