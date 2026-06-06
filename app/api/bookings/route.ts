import { createClient } from '@/lib/supabase/server'
import { bookingSchema } from '@/lib/validations'
import { selectDealer } from '@/lib/dealer-assignment'
import type { Dealer } from '@/types'

export async function POST(request: Request) {
  const body = await request.json()
  const parsed = bookingSchema.safeParse(body)

  if (!parsed.success) {
    return Response.json(
      { error: 'Invalid booking data', details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const supabase = await createClient()

  const { data: vehicle, error: vehicleError } = await supabase
    .from('vehicles')
    .select('id, brand')
    .eq('id', parsed.data.vehicle_id)
    .single()

  if (vehicleError || !vehicle) {
    return Response.json({ error: 'Vehicle not found' }, { status: 404 })
  }

  const { data: dealers, error: dealerError } = await supabase
    .from('dealers')
    .select('*')
    .eq('brand', vehicle.brand)
    .eq('is_active', true)

  if (dealerError) {
    return Response.json({ error: 'Failed to find dealer' }, { status: 500 })
  }

  const dealer = selectDealer(dealers as Dealer[], vehicle.brand, parsed.data.buyer_city)

  if (!dealer) {
    return Response.json(
      {
        waitlist: true,
        message: `We're coming to ${parsed.data.buyer_city} soon. We've added you to the waitlist and will contact you when we launch there.`,
      },
      { status: 200 }
    )
  }

  const { data: booking, error: bookingError } = await supabase
    .from('bookings')
    .insert({
      ...parsed.data,
      dealer_id: dealer.id,
      status: 'pending',
    })
    .select()
    .single()

  if (bookingError) {
    return Response.json({ error: 'Failed to create booking' }, { status: 500 })
  }

  return Response.json({ booking, dealer }, { status: 201 })
}
