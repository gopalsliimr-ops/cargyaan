import { bookingSchema } from '@/lib/validations'

const validBooking = {
  vehicle_id: '550e8400-e29b-41d4-a716-446655440000',
  buyer_name: 'Rahul Sharma',
  buyer_email: 'rahul@example.com',
  buyer_phone: '9876543210',
  buyer_city: 'Pune',
  preferred_date: '2099-07-01',
  preferred_time: 'morning',
  budget_range: '10-15l',
  finance_needed: false,
  trade_in: false,
}

describe('bookingSchema validation', () => {
  it('passes with valid data', () => {
    const result = bookingSchema.safeParse(validBooking)
    expect(result.success).toBe(true)
  })

  it('rejects invalid phone number', () => {
    const result = bookingSchema.safeParse({ ...validBooking, buyer_phone: '1234567890' })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].message).toBe('Enter a valid 10-digit Indian mobile number')
  })

  it('rejects invalid email', () => {
    const result = bookingSchema.safeParse({ ...validBooking, buyer_email: 'not-an-email' })
    expect(result.success).toBe(false)
  })

  it('rejects invalid preferred_time value', () => {
    const result = bookingSchema.safeParse({ ...validBooking, preferred_time: 'night' })
    expect(result.success).toBe(false)
  })

  it('rejects invalid budget_range value', () => {
    const result = bookingSchema.safeParse({ ...validBooking, budget_range: 'cheap' })
    expect(result.success).toBe(false)
  })

  it('defaults finance_needed to false when omitted', () => {
    const { finance_needed, ...rest } = validBooking
    const result = bookingSchema.safeParse(rest)
    expect(result.success).toBe(true)
    expect((result as any).data.finance_needed).toBe(false)
  })
})
