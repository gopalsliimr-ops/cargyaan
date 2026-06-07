import { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { runAdvisorEngine, scoreVehicle } from '@/lib/advisor-engine'
import { generateExplanation, generateNoMatchExplanation } from '@/lib/gemini'
import { z } from 'zod'
import type { Vehicle, AdvisorRecommendation } from '@/types'

const schema = z.object({
  budget:       z.enum(['under-8l', '8-12l', '12-18l', '18-25l', 'above-25l']),
  people:       z.enum(['just-me', 'couple', 'family-4', 'family-6plus']),
  usage:        z.enum(['city-only', 'mix', 'mostly-highway']),
  km_per_month: z.enum(['under-500', '500-1500', 'above-1500']),
  priority:     z.enum(['running-cost', 'features', 'safety', 'brand']),
  transmission: z.enum(['manual', 'automatic', 'no-preference']),
})

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  if (!body) return Response.json({ error: 'Invalid JSON' }, { status: 400 })

  const parsed = schema.safeParse(body)
  if (!parsed.success) return Response.json({ error: 'Invalid answers' }, { status: 400 })

  const answers = parsed.data
  const engine = runAdvisorEngine(answers)
  const supabase = await createClient()

  let query = supabase
    .from('vehicles')
    .select('*')
    .gte('price_ex_showroom', engine.budget_min)
    .lte('price_ex_showroom', engine.budget_max)
    .limit(20)

  if (engine.body_type) query = query.eq('body_type', engine.body_type)
  if (engine.fuel_type) query = query.eq('fuel_type', engine.fuel_type)
  if (engine.transmission) query = query.eq('transmission', engine.transmission)

  let { data: vehicles } = await query

  // Fallback: relax filters if no results
  if (!vehicles?.length) {
    const fallback = await supabase
      .from('vehicles')
      .select('*')
      .gte('price_ex_showroom', engine.budget_min)
      .lte('price_ex_showroom', engine.budget_max)
      .limit(20)
    vehicles = fallback.data
  }

  if (!vehicles?.length) {
    return Response.json({
      recommendations: [],
      conflict_explanation: 'No cars found in our catalogue for your budget. Please try a higher budget range.',
    })
  }

  const top3 = (vehicles as Vehicle[])
    .map(v => ({ vehicle: v, score: scoreVehicle(v, answers) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

  const geminiAvailable = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key'

  const fallbackExplanation = (vehicle: Vehicle) => {
    const onRoad = ((vehicle.price_ex_showroom + vehicle.rto_charges + vehicle.insurance_first_year + vehicle.misc_charges) / 100000).toFixed(1)
    return `The ${vehicle.brand} ${vehicle.model} ${vehicle.variant} fits your budget at ₹${onRoad}L on-road, with ${vehicle.fuel_type} fuel and ${vehicle.transmission} transmission.`
  }

  const [recommendations, conflictExplanation] = await Promise.all([
    Promise.all(
      top3.map(async ({ vehicle, score }): Promise<AdvisorRecommendation> => ({
        vehicle,
        explanation: geminiAvailable
          ? await generateExplanation(vehicle, answers).catch(() => fallbackExplanation(vehicle))
          : fallbackExplanation(vehicle),
        match_score: score,
      }))
    ),
    engine.conflict_note && geminiAvailable
      ? generateNoMatchExplanation(answers, engine.conflict_note).catch(() => null)
      : Promise.resolve(null),
  ])

  return Response.json({ recommendations, conflict_explanation: conflictExplanation })
}
