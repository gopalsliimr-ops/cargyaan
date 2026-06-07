import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/utils'
import type { BookingWithRelations } from '@/types'

interface PageProps {
  searchParams: Promise<{ secret?: string }>
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-[#0F4C5C]/10 text-[#0F4C5C]',
  visited: 'bg-green-100 text-green-700',
  no_show: 'bg-red-100 text-red-700',
}

export default async function AdminBookingsPage({ searchParams }: PageProps) {
  const sp = await searchParams
  if (sp.secret !== process.env.ADMIN_SECRET) {
    redirect('/')
  }

  const supabase = await createClient()
  const { data: bookings, error } = await supabase
    .from('bookings')
    .select('*, vehicles(*), dealers(*)')
    .order('created_at', { ascending: false })

  if (error) return <p className="text-red-500">Failed to load bookings.</p>

  return (
    <div>
      <h1 className="mb-2 font-display text-2xl font-bold text-[#0A2E37]">All Bookings</h1>
      <p className="mb-8 text-sm text-[#7A9AA3]">{bookings?.length ?? 0} total bookings</p>

      {!bookings?.length ? (
        <p className="text-[#7A9AA3]">No bookings yet.</p>
      ) : (
        <div className="space-y-4">
          {(bookings as BookingWithRelations[]).map(b => (
            <div key={b.id} className="rounded-xl border border-[#0F4C5C]/20 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-[#0A2E37]">{b.buyer_name}</p>
                  <p className="text-sm text-[#7A9AA3]">{b.buyer_phone} · {b.buyer_email}</p>
                  <p className="text-sm text-[#7A9AA3]">{b.buyer_city}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_COLORS[b.status]}`}>
                  {b.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div>
                  <p className="text-xs text-[#7A9AA3]">Vehicle</p>
                  <p className="font-medium text-[#0A2E37]">{b.vehicles.brand} {b.vehicles.model}</p>
                  <p className="text-xs text-[#7A9AA3]">{b.vehicles.variant}</p>
                </div>
                <div>
                  <p className="text-xs text-[#7A9AA3]">Dealer</p>
                  <p className="font-medium text-[#0A2E37]">{b.dealers.name}</p>
                  <p className="text-xs text-[#7A9AA3]">{b.dealers.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-[#7A9AA3]">Visit</p>
                  <p className="font-medium text-[#0A2E37]">{b.preferred_date}</p>
                  <p className="text-xs capitalize text-[#7A9AA3]">{b.preferred_time}</p>
                </div>
                <div>
                  <p className="text-xs text-[#7A9AA3]">Budget</p>
                  <p className="font-medium capitalize text-[#0A2E37]">{b.budget_range.replace(/-/g, ' ')}</p>
                  <div className="mt-1 flex gap-2">
                    {b.finance_needed && <span className="rounded bg-[#0F4C5C]/10 px-1.5 py-0.5 text-[10px] text-[#0F4C5C]">Finance</span>}
                    {b.trade_in && <span className="rounded bg-[#0F4C5C]/10 px-1.5 py-0.5 text-[10px] text-[#0F4C5C]">Trade-in</span>}
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs text-[#7A9AA3]">
                Booked: {new Date(b.created_at).toLocaleString('en-IN')}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
