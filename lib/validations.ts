import { z } from 'zod'

export const bookingSchema = z.object({
  vehicle_id: z.string().uuid('Invalid vehicle'),
  buyer_name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  buyer_email: z.string().email('Enter a valid email address').optional().or(z.literal('')),
  buyer_phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  buyer_city: z.string().min(2, 'City is required').max(100),
  preferred_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format')
    .refine(date => new Date(date) > new Date(), 'Visit date must be in the future'),
  preferred_time: z.enum(['morning', 'afternoon', 'evening']),
  budget_range: z.enum(['under-10l', '10-15l', '15-20l', '20-30l', 'above-30l']),
  finance_needed: z.boolean().default(false),
  trade_in: z.boolean().default(false),
  variant_interest: z.string().max(200).optional(),
})

export type BookingInput = z.infer<typeof bookingSchema>

export const vehicleSearchSchema = z.object({
  brand: z.string().optional(),
  body_type: z.string().optional(),
  fuel_type: z.string().optional(),
  transmission: z.enum(['manual', 'automatic']).optional(),
  budget_min: z.coerce.number().optional(),
  budget_max: z.coerce.number().optional(),
  q: z.string().optional(),
})

export type VehicleSearchInput = z.infer<typeof vehicleSearchSchema>
