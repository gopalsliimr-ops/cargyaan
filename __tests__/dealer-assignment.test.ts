import { selectDealer } from '@/lib/dealer-assignment'
import type { Dealer } from '@/types'

const pureDealer: Dealer = {
  id: 'dealer-1',
  name: 'Test Hyundai Pune',
  brand: 'Hyundai',
  city: 'Pune',
  address: 'Test Address',
  phone: '9800000001',
  email: 'test@test.com',
  is_active: true,
  created_at: new Date().toISOString(),
}

describe('selectDealer', () => {
  it('returns the active dealer when one exists for brand+city', () => {
    const result = selectDealer([pureDealer], 'Hyundai', 'Pune')
    expect(result).toEqual(pureDealer)
  })

  it('returns null when no dealer exists for that city', () => {
    const result = selectDealer([pureDealer], 'Hyundai', 'Mumbai')
    expect(result).toBeNull()
  })

  it('returns null when no dealer exists for that brand', () => {
    const result = selectDealer([pureDealer], 'Maruti', 'Pune')
    expect(result).toBeNull()
  })

  it('is case-insensitive for brand and city', () => {
    const result = selectDealer([pureDealer], 'hyundai', 'pune')
    expect(result).toEqual(pureDealer)
  })

  it('ignores inactive dealers', () => {
    const inactiveDealer: Dealer = { ...pureDealer, is_active: false }
    const result = selectDealer([inactiveDealer], 'Hyundai', 'Pune')
    expect(result).toBeNull()
  })

  it('returns first active dealer when multiple exist (data integrity fallback)', () => {
    const secondDealer: Dealer = { ...pureDealer, id: 'dealer-2', name: 'Other Hyundai Pune' }
    const result = selectDealer([pureDealer, secondDealer], 'Hyundai', 'Pune')
    expect(result).toEqual(pureDealer)
  })
})
