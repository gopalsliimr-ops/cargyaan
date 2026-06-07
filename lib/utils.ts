import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(rupees: number): string {
  if (rupees >= 10000000) return `₹${(rupees / 10000000).toFixed(2)} Cr`
  if (rupees >= 100000) return `₹${(rupees / 100000).toFixed(2)} L`
  return `₹${rupees.toLocaleString('en-IN')}`
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
}

export function deslugify(slug: string): string {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}

export const BUDGET_LABELS: Record<string, string> = {
  'under-10l': 'Under ₹10 Lakh',
  '10-15l': '₹10 – ₹15 Lakh',
  '15-20l': '₹15 – ₹20 Lakh',
  '20-30l': '₹20 – ₹30 Lakh',
  'above-30l': 'Above ₹30 Lakh',
}

export const BUDGET_RANGES: Record<string, { min: number; max: number }> = {
  'under-10l':  { min: 0,        max: 1000000  },
  '10-15l':     { min: 1000001,  max: 1500000  },
  '15-20l':     { min: 1500001,  max: 2000000  },
  '20-30l':     { min: 2000001,  max: 3000000  },
  'above-30l':  { min: 3000001,  max: 99999999 },
}

export const BUDGET_OPTIONS = [
  { value: 'all',        label: 'Any Budget' },
  { value: 'under-10l',  label: 'Under ₹10L',    min: 0,        max: 1000000  },
  { value: '10-15l',     label: '₹10L – ₹15L',   min: 1000001,  max: 1500000  },
  { value: '15-20l',     label: '₹15L – ₹20L',   min: 1500001,  max: 2000000  },
  { value: '20-30l',     label: '₹20L – ₹30L',   min: 2000001,  max: 3000000  },
  { value: 'above-30l',  label: 'Above ₹30L',     min: 3000001,  max: 99999999 },
] as const
