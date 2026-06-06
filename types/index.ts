export type BodyType = 'hatchback' | 'suv' | 'sedan' | 'mpv' | 'coupe'
export type FuelType = 'petrol' | 'diesel' | 'electric' | 'cng' | 'hybrid'
export type Transmission = 'manual' | 'automatic'
export type PreferredTime = 'morning' | 'afternoon' | 'evening'
export type BudgetRange = 'under-10l' | '10-15l' | '15-20l' | '20-30l' | 'above-30l'
export type BookingStatus = 'pending' | 'confirmed' | 'visited' | 'no_show'

export interface Vehicle {
  id: string
  brand: string
  model: string
  variant: string
  body_type: BodyType
  fuel_type: FuelType
  transmission: Transmission
  price_ex_showroom: number
  rto_charges: number
  insurance_first_year: number
  misc_charges: number
  engine_cc: number | null
  power_bhp: number | null
  torque_nm: number | null
  mileage_kmpl: number | null
  seating_capacity: number
  image_url: string | null
  is_popular: boolean
  created_at: string
}

export interface Dealer {
  id: string
  name: string
  brand: string
  city: string
  address: string
  phone: string
  email: string
  is_active: boolean
  created_at: string
}

export interface Booking {
  id: string
  vehicle_id: string
  dealer_id: string
  buyer_name: string
  buyer_email: string
  buyer_phone: string
  buyer_city: string
  preferred_date: string
  preferred_time: PreferredTime
  budget_range: BudgetRange
  finance_needed: boolean
  trade_in: boolean
  variant_interest: string | null
  status: BookingStatus
  created_at: string
}

export interface BookingWithRelations extends Booking {
  vehicles: Vehicle
  dealers: Dealer
}

export interface VehicleSearchParams {
  brand?: string
  body_type?: BodyType
  fuel_type?: FuelType
  transmission?: Transmission
  budget_min?: number
  budget_max?: number
  q?: string
}

export type AdvisorBudget = 'under-8l' | '8-12l' | '12-18l' | '18-25l' | 'above-25l'
export type AdvisorPeople = 'just-me' | 'couple' | 'family-4' | 'family-6plus'
export type AdvisorUsage = 'city-only' | 'mix' | 'mostly-highway'
export type AdvisorKm = 'under-500' | '500-1500' | 'above-1500'
export type AdvisorPriority = 'running-cost' | 'features' | 'safety' | 'brand'
export type AdvisorTransmission = 'manual' | 'automatic' | 'no-preference'

export interface AdvisorAnswers {
  budget: AdvisorBudget
  people: AdvisorPeople
  usage: AdvisorUsage
  km_per_month: AdvisorKm
  priority: AdvisorPriority
  transmission: AdvisorTransmission
}

export interface AdvisorRecommendation {
  vehicle: Vehicle
  explanation: string
  match_score: number
}
