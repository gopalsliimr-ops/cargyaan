import { GoogleGenerativeAI } from '@google/generative-ai'
import type { AdvisorAnswers, Vehicle } from '@/types'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })

const LABELS = {
  budget: { 'under-8l': 'under ₹8L', '8-12l': '₹8–12L', '12-18l': '₹12–18L', '18-25l': '₹18–25L', 'above-25l': 'above ₹25L' },
  people: { 'just-me': 'solo', 'couple': 'couple', 'family-4': 'family of 4', 'family-6plus': 'family of 6+' },
  km: { 'under-500': 'under 500 km/month', '500-1500': '500–1500 km/month', 'above-1500': 'above 1500 km/month' },
  priority: { 'running-cost': 'low running cost', 'features': 'latest features', 'safety': 'maximum safety', 'brand': 'brand reputation' },
  usage: { 'city-only': 'city only', 'mix': 'city and highway mix', 'mostly-highway': 'mostly highway' },
}

export async function generateExplanation(vehicle: Vehicle, answers: AdvisorAnswers): Promise<string> {
  const onRoad = vehicle.price_ex_showroom + vehicle.rto_charges + vehicle.insurance_first_year + vehicle.misc_charges

  const prompt = `You are CarGyaan, a knowledgeable car-buying friend. Write a 2–3 sentence explanation of why the ${vehicle.brand} ${vehicle.model} ${vehicle.variant} suits this specific buyer.

Buyer: ${LABELS.people[answers.people]}, ${LABELS.usage[answers.usage]}, ${LABELS.km[answers.km_per_month]}, priority: ${LABELS.priority[answers.priority]}, budget ${LABELS.budget[answers.budget]}.
Car: ₹${(onRoad / 100000).toFixed(2)}L on-road, ${vehicle.fuel_type}, ${vehicle.transmission}, ${vehicle.mileage_kmpl} kmpl, ${vehicle.seating_capacity} seats.

Rules: Be specific to this buyer. No marketing language. If diesel, mention fuel saving. Max 3 sentences.`

  const result = await model.generateContent(prompt)
  return result.response.text().trim()
}

export async function generateNoMatchExplanation(answers: AdvisorAnswers, conflictNote: string): Promise<string> {
  const prompt = `You are CarGyaan. A buyer's requirements have no exact match. Explain honestly in 1–2 sentences and suggest the tradeoff.

Conflict: ${conflictNote}
Budget: ${LABELS.budget[answers.budget]}

Be direct and helpful. No marketing language. Max 2 sentences.`

  const result = await model.generateContent(prompt)
  return result.response.text().trim()
}
