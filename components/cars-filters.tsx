'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SearchBar } from '@/components/search-bar'
import { BUDGET_OPTIONS } from '@/lib/utils'

export function CarsFilters() {
  const router = useRouter()
  const sp = useSearchParams()

  function update(key: string, value: string) {
    const params = new URLSearchParams(sp.toString())
    if (!value || value === 'all') params.delete(key)
    else params.set(key, value)
    router.push(`/cars?${params.toString()}`)
  }

  const hasFilters = ['brand', 'body_type', 'fuel_type', 'transmission', 'budget', 'q'].some(k => sp.has(k))
  const activeChips = [
    sp.get('brand') && { key: 'brand', label: sp.get('brand')! },
    sp.get('body_type') && { key: 'body_type', label: sp.get('body_type')! },
    sp.get('fuel_type') && { key: 'fuel_type', label: sp.get('fuel_type')! },
    sp.get('transmission') && { key: 'transmission', label: sp.get('transmission')! },
    sp.get('budget') && { key: 'budget', label: BUDGET_OPTIONS.find(b => b.value === sp.get('budget'))?.label ?? sp.get('budget')! },
  ].filter(Boolean) as { key: string; label: string }[]

  return (
    <div className="mb-8 space-y-3">
      <div className="flex flex-wrap gap-3">
        <div className="w-full sm:w-64">
          <SearchBar />
        </div>
        <Select value={sp.get('body_type') ?? 'all'} onValueChange={v => update('body_type', v ?? 'all')}>
          <SelectTrigger className="w-40 border-[rgba(15,76,92,0.15)]">
            <SelectValue placeholder="Body Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="suv">SUV</SelectItem>
            <SelectItem value="hatchback">Hatchback</SelectItem>
            <SelectItem value="sedan">Sedan</SelectItem>
            <SelectItem value="mpv">MPV</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sp.get('fuel_type') ?? 'all'} onValueChange={v => update('fuel_type', v ?? 'all')}>
          <SelectTrigger className="w-40 border-[rgba(15,76,92,0.15)]">
            <SelectValue placeholder="Fuel Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Fuels</SelectItem>
            <SelectItem value="petrol">Petrol</SelectItem>
            <SelectItem value="diesel">Diesel</SelectItem>
            <SelectItem value="electric">Electric</SelectItem>
            <SelectItem value="cng">CNG</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sp.get('transmission') ?? 'all'} onValueChange={v => update('transmission', v ?? 'all')}>
          <SelectTrigger className="w-44 border-[rgba(15,76,92,0.15)]">
            <SelectValue placeholder="Transmission" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Transmission</SelectItem>
            <SelectItem value="manual">Manual</SelectItem>
            <SelectItem value="automatic">Automatic</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sp.get('budget') ?? 'all'} onValueChange={v => update('budget', v ?? 'all')}>
          <SelectTrigger className="w-44 border-[rgba(15,76,92,0.15)]">
            <SelectValue placeholder="Budget" />
          </SelectTrigger>
          <SelectContent>
            {BUDGET_OPTIONS.map(b => (
              <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasFilters && (
          <Link href="/cars" className="flex items-center text-sm text-[#7A9AA3] transition-colors hover:text-red-500">
            Clear all
          </Link>
        )}
      </div>

      {/* Active filter chips */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeChips.map(chip => (
            <button
              key={chip.key}
              onClick={() => update(chip.key, 'all')}
              className="flex items-center gap-1.5 rounded-full border border-[#0F4C5C]/30 bg-[#0F4C5C]/5 px-3 py-1 text-xs font-medium capitalize text-[#0F4C5C] transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
            >
              {chip.label}
              <span className="text-[10px] opacity-60">×</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
