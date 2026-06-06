'use client'

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'cg_shortlist'

export function useShortlist() {
  const [ids, setIds] = useState<string[]>([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setIds(JSON.parse(stored))
    } catch {}
  }, [])

  const toggle = useCallback((vehicleId: string) => {
    setIds(prev => {
      const next = prev.includes(vehicleId)
        ? prev.filter(id => id !== vehicleId)
        : [...prev, vehicleId]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const isShortlisted = useCallback(
    (vehicleId: string) => ids.includes(vehicleId),
    [ids]
  )

  return { ids, toggle, isShortlisted, count: ids.length }
}
