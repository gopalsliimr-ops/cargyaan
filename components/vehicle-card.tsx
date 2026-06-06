import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Fuel, Zap } from 'lucide-react'
import { formatPrice, slugify } from '@/lib/utils'
import { ShortlistButton } from './shortlist-button'
import type { Vehicle } from '@/types'

interface VehicleCardProps {
  vehicle: Vehicle
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const href = `/cars/${slugify(vehicle.brand)}/${slugify(vehicle.model)}`

  return (
    <Link href={href}>
      <Card className="group relative overflow-hidden transition-shadow hover:shadow-md">
        <div className="absolute right-2 top-2 z-10">
          <ShortlistButton vehicleId={vehicle.id} />
        </div>
        <div className="aspect-[16/10] w-full bg-slate-100">
          {vehicle.image_url ? (
            <img
              src={vehicle.image_url}
              alt={`${vehicle.brand} ${vehicle.model}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-300 text-sm">
              {vehicle.brand} {vehicle.model}
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                {vehicle.brand}
              </p>
              <h3 className="font-semibold text-slate-900">
                {vehicle.model}
                <span className="ml-1 text-sm font-normal text-slate-500">
                  {vehicle.variant}
                </span>
              </h3>
            </div>
            {vehicle.is_popular && (
              <Badge variant="secondary" className="shrink-0 text-xs">
                Popular
              </Badge>
            )}
          </div>
          <p className="mt-2 text-lg font-bold text-slate-900">
            {formatPrice(vehicle.price_ex_showroom)}
            <span className="ml-1 text-xs font-normal text-slate-400">ex-showroom</span>
          </p>
          <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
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
        </CardContent>
      </Card>
    </Link>
  )
}
