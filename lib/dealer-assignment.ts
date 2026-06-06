import type { Dealer } from '@/types'

export function selectDealer(
  dealers: Dealer[],
  brand: string,
  city: string
): Dealer | null {
  const match = dealers.find(
    d =>
      d.is_active &&
      d.brand.toLowerCase() === brand.toLowerCase() &&
      d.city.toLowerCase() === city.toLowerCase()
  )
  return match ?? null
}
