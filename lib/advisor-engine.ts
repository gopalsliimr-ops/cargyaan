import type { AdvisorAnswers, AdvisorBudget } from '@/types'

const BUDGET_MAP: Record<AdvisorBudget, { min: number; max: number }> = {
  'under-8l':  { min: 0,       max: 800000 },
  '8-12l':     { min: 800001,  max: 1200000 },
  '12-18l':    { min: 1200001, max: 1800000 },
  '18-25l':    { min: 1800001, max: 2500000 },
  'above-25l': { min: 2500001, max: 99999999 },
}

export interface EngineResult {
  budget_min: number
  budget_max: number
  body_type?: string
  fuel_type?: string
  transmission?: string
  conflict_note?: string
}

export function runAdvisorEngine(answers: AdvisorAnswers): EngineResult {
  const budget = BUDGET_MAP[answers.budget]
  const result: EngineResult = { budget_min: budget.min, budget_max: budget.max }

  // Diesel only worth it above 1500km/month
  result.fuel_type = answers.km_per_month === 'above-1500' ? 'diesel' : 'petrol'

  // Infer body type from passenger count
  if (answers.people === 'family-6plus') {
    result.body_type = 'mpv'
    if (budget.max < 1400000) {
      result.conflict_note =
        'A 6+ seater under your budget is not available — closest options start around ₹14L. Showing nearest alternatives.'
    }
  } else if (answers.people === 'family-4') {
    result.body_type = 'suv'
  }

  if (answers.transmission !== 'no-preference') {
    result.transmission = answers.transmission
  }

  return result
}

export function scoreVehicle(
  vehicle: { is_popular: boolean; mileage_kmpl: number | null; transmission: string; fuel_type: string; brand: string },
  answers: AdvisorAnswers
): number {
  let score = vehicle.is_popular ? 20 : 0

  if (answers.priority === 'running-cost') {
    if (vehicle.mileage_kmpl) score += Math.min(vehicle.mileage_kmpl * 2, 30)
    if (answers.km_per_month === 'above-1500' && vehicle.fuel_type === 'diesel') score += 15
  }

  if (answers.priority === 'features' && vehicle.transmission === 'automatic') score += 15

  if (answers.priority === 'brand' && ['Hyundai', 'Maruti', 'Tata', 'Kia'].includes(vehicle.brand)) score += 15

  if (answers.transmission !== 'no-preference' && vehicle.transmission === answers.transmission) score += 20

  return score
}
