import Link from 'next/link'
import { Fuel, Zap } from 'lucide-react'
import { formatPrice, slugify } from '@/lib/utils'
import { ShortlistButton } from './shortlist-button'
import type { Vehicle } from '@/types'

interface VehicleCardProps {
  vehicle: Vehicle
}

const BRAND_INITIALS: Record<string, string> = {
  maruti: 'M', hyundai: 'H', tata: 'T', mahindra: 'M',
  kia: 'K', toyota: 'T', honda: 'H', mg: 'MG',
  volkswagen: 'VW', skoda: 'S',
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const href = `/cars/${slugify(vehicle.brand)}/${slugify(vehicle.model)}`
  const onRoad = vehicle.price_ex_showroom + vehicle.rto_charges + vehicle.insurance_first_year + vehicle.misc_charges
  const initial = BRAND_INITIALS[vehicle.brand.toLowerCase()] ?? vehicle.brand[0].toUpperCase()

  return (
    <Link href={href} className="group block">
      <div className="relative overflow-hidden rounded-xl border border-[rgba(15,76,92,0.10)] bg-white transition-all duration-300 hover:border-[rgba(15,76,92,0.20)] hover:shadow-[0_8px_24px_rgba(15,76,92,0.10)]">
        {/* Shortlist button */}
        <div className="absolute right-2.5 top-2.5 z-10">
          <ShortlistButton vehicleId={vehicle.id} />
        </div>

        {/* Image area */}
        <div className="aspect-[16/10] w-full overflow-hidden">
          {vehicle.image_url ? (
            <img
              src={vehicle.image_url}
              alt={`${vehicle.brand} ${vehicle.model}`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className="flex h-full flex-col items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #0F4C5C 0%, #0A2E37 100%)' }}
            >
              <span className="font-display text-5xl font-bold text-white/15 select-none leading-none">
                {initial}
              </span>
              <span className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                {vehicle.brand}
              </span>
            </div>
          )}
        </div>

        {/* Popular badge — overlaps image bottom */}
        {vehicle.is_popular && (
          <div className="absolute left-3 top-3">
            <span className="rounded-full bg-[#0F4C5C] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              Popular
            </span>
          </div>
        )}

        {/* Card body */}
        <div className="p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#7A9AA3]">
            {vehicle.brand}
          </p>
          <h3 className="mt-0.5 font-display text-[17px] font-semibold leading-snug text-[#0A2E37]">
            {vehicle.model}
            <span className="ml-1.5 text-sm font-normal text-[#7A9AA3]">{vehicle.variant}</span>
          </h3>

          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold text-[#0A2E37]">
              {formatPrice(vehicle.price_ex_showroom)}
            </span>
            <span className="text-[11px] text-[#7A9AA3]">ex-showroom</span>
          </div>
          <p className="text-[11px] text-[#7A9AA3]">
            {formatPrice(onRoad)} on-road est.
          </p>

          <div className="mt-3 flex items-center gap-3 border-t border-[rgba(15,76,92,0.06)] pt-3 text-[11px] text-[#7A9AA3]">
            <span className="flex items-center gap-1">
              <Fuel className="h-3 w-3" />
              {vehicle.fuel_type}
            </span>
            <span className="flex items-center gap-1">
              <Zap className="h-3 w-3" />
              {vehicle.transmission}
            </span>
            {vehicle.mileage_kmpl && (
              <span>{vehicle.mileage_kmpl} kmpl</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
