import { createClient } from '@/lib/supabase/server'
import { vehicleSearchSchema } from '@/lib/validations'
import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const parsed = vehicleSearchSchema.safeParse(Object.fromEntries(searchParams))

  if (!parsed.success) {
    return Response.json({ error: 'Invalid search parameters' }, { status: 400 })
  }

  const { brand, body_type, fuel_type, transmission, budget_min, budget_max, q } = parsed.data
  const supabase = await createClient()
  let query = supabase.from('vehicles').select('*').order('is_popular', { ascending: false })

  if (brand) query = query.ilike('brand', brand)
  if (body_type) query = query.eq('body_type', body_type)
  if (fuel_type) query = query.eq('fuel_type', fuel_type)
  if (transmission) query = query.eq('transmission', transmission)
  if (budget_min !== undefined) query = query.gte('price_ex_showroom', budget_min)
  if (budget_max !== undefined) query = query.lte('price_ex_showroom', budget_max)
  if (q) query = query.or(`brand.ilike.%${q}%,model.ilike.%${q}%`)

  const { data, error } = await query.limit(50)

  if (error) return Response.json({ error: 'Failed to fetch vehicles' }, { status: 500 })

  return Response.json(data)
}
