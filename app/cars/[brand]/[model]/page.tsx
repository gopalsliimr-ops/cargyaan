import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { DealerPromiseBadge } from '@/components/dealer-promise-badge'
import { ShortlistButton } from '@/components/shortlist-button'
import { createClient } from '@/lib/supabase/server'
import { formatPrice, deslugify } from '@/lib/utils'
import { Fuel, Zap, Gauge, Users, Settings2 } from 'lucide-react'
import type { Vehicle } from '@/types'

interface PageProps {
  params: Promise<{ brand: string; model: string }>
}

export default async function CarDetailPage({ params }: PageProps) {
  const { brand: brandSlug, model: modelSlug } = await params
  const brand = deslugify(brandSlug)
  const model = deslugify(modelSlug)

  const supabase = await createClient()
  const { data: variants, error } = await supabase
    .from('vehicles')
    .select('*')
    .ilike('brand', brand)
    .ilike('model', model)
    .order('price_ex_showroom', { ascending: true })

  if (error || !variants?.length) notFound()

  const vehicles = variants as Vehicle[]
  const base = vehicles[0]

  const specItems = [
    { icon: Settings2, label: 'Engine', value: base.engine_cc ? `${base.engine_cc} cc` : '—' },
    { icon: Zap, label: 'Power', value: base.power_bhp ? `${base.power_bhp} bhp` : '—' },
    { icon: Gauge, label: 'Mileage', value: base.mileage_kmpl ? `${base.mileage_kmpl} kmpl` : '—' },
    { icon: Users, label: 'Seating', value: `${base.seating_capacity} seats` },
    { icon: Fuel, label: 'Fuel', value: base.fuel_type },
  ]

  return (
    <div className="mx-auto max-w-4xl">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-[#7A9AA3]">
        <Link href="/cars" className="hover:text-[#0F4C5C]">Cars</Link>
        <span>/</span>
        <Link href={`/cars?brand=${base.brand}`} className="hover:text-[#0F4C5C]">{base.brand}</Link>
        <span>/</span>
        <span className="text-[#0A2E37]">{base.model}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Left: Image + specs */}
        <div>
          <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0F4C5C]/5">
            {base.image_url ? (
              <img src={base.image_url} alt={`${base.brand} ${base.model}`} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-[#7A9AA3] text-sm">
                {base.brand} {base.model}
              </div>
            )}
          </div>

          {/* Specs grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {specItems.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-xl bg-[#0F4C5C]/5 p-3">
                <div className="flex items-center gap-1.5 text-[#7A9AA3]">
                  <Icon className="h-3.5 w-3.5" />
                  <span className="text-xs">{label}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#0A2E37] capitalize">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Pricing + CTA */}
        <div>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-[#7A9AA3]">{base.brand}</p>
              <h1 className="font-display text-3xl font-bold text-[#0A2E37]">{base.model}</h1>
            </div>
            <ShortlistButton vehicleId={base.id} />
          </div>

          <p className="mt-4 font-display text-3xl font-bold text-[#0A2E37]">
            {formatPrice(vehicles[0].price_ex_showroom)}
            {vehicles.length > 1 && (
              <span className="text-lg font-normal text-[#7A9AA3]">
                {' '}– {formatPrice(vehicles[vehicles.length - 1].price_ex_showroom)}
              </span>
            )}
          </p>
          <p className="text-sm text-[#7A9AA3]">ex-showroom price</p>

          {/* On-road price breakdown */}
          <div className="mt-4 rounded-xl border border-[#0F4C5C]/20 bg-[#0F4C5C]/5 p-4">
            <p className="mb-3 text-sm font-semibold text-[#0A2E37]">On-Road Price (Pune)</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#7A9AA3]">
                <span>Ex-showroom price</span>
                <span>{formatPrice(base.price_ex_showroom)}</span>
              </div>
              <div className="flex justify-between text-[#7A9AA3]">
                <span>RTO charges</span>
                <span>{formatPrice(base.rto_charges)}</span>
              </div>
              <div className="flex justify-between text-[#7A9AA3]">
                <span>Insurance (1st year)</span>
                <span>{formatPrice(base.insurance_first_year)}</span>
              </div>
              <div className="flex justify-between text-[#7A9AA3]">
                <span>Handling &amp; misc</span>
                <span>{formatPrice(base.misc_charges)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-[#0A2E37]">
                <span>Estimated on-road</span>
                <span>{formatPrice(base.price_ex_showroom + base.rto_charges + base.insurance_first_year + base.misc_charges)}</span>
              </div>
            </div>
            <p className="mt-2 text-xs text-[#7A9AA3]">* Estimates for Pune. Actual charges may vary.</p>
          </div>

          {/* Variants */}
          {vehicles.length > 1 && (
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-semibold text-[#0A2E37]">Available Variants</h3>
              <div className="space-y-2">
                {vehicles.map(v => (
                  <div key={v.id} className="flex items-center justify-between rounded-lg border border-[#0F4C5C]/20 px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-[#0A2E37]">{v.variant}</p>
                      <p className="text-xs text-[#7A9AA3] capitalize">{v.fuel_type} · {v.transmission}</p>
                    </div>
                    <p className="text-sm font-semibold text-[#0A2E37]">{formatPrice(v.price_ex_showroom)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator className="my-6" />

          <DealerPromiseBadge className="mb-6" />

          <Link href={`/book/${base.id}`}>
            <Button size="lg" className="w-full bg-[#F4845F] text-white hover:bg-[#F4845F]/90 text-base">
              Book a Free Visit
            </Button>
          </Link>
          <p className="mt-2 text-center text-xs text-[#7A9AA3]">
            No payment. No commitment. One dealer will contact you.
          </p>
        </div>
      </div>
    </div>
  )
}
