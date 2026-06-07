'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DealerPromiseBadge } from './dealer-promise-badge'
import { bookingSchema, type BookingInput } from '@/lib/validations'
import { BUDGET_LABELS } from '@/lib/utils'
import type { Vehicle } from '@/types'

interface BookingFormProps {
  vehicle: Vehicle
}

export function BookingForm({ vehicle }: BookingFormProps) {
  const [step, setStep] = useState<1 | 2>(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const form = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema) as any,
    defaultValues: {
      vehicle_id: vehicle.id,
      finance_needed: false,
      trade_in: false,
    },
  })

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  const maxDate = new Date()
  maxDate.setDate(maxDate.getDate() + 30)
  const maxDateStr = maxDate.toISOString().split('T')[0]

  async function onSubmit(data: BookingInput) {
    setIsSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Something went wrong')
      router.push(`/booking/confirmed?waitlist=${json.waitlist ?? false}&city=${data.buyer_city}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <input type="hidden" {...form.register('vehicle_id')} />

      {step === 1 && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="buyer_name">Full Name</Label>
              <Input id="buyer_name" placeholder="Rahul Sharma" {...form.register('buyer_name')} />
              {form.formState.errors.buyer_name && (
                <p className="text-xs text-red-500">{form.formState.errors.buyer_name.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="buyer_phone">Mobile Number</Label>
              <Input id="buyer_phone" placeholder="9876543210" maxLength={10} {...form.register('buyer_phone')} />
              {form.formState.errors.buyer_phone && (
                <p className="text-xs text-red-500">{form.formState.errors.buyer_phone.message}</p>
              )}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="buyer_email">Email Address <span className="text-[#7A9AA3]">(optional)</span></Label>
            <Input id="buyer_email" type="email" placeholder="rahul@example.com" {...form.register('buyer_email')} />
            {form.formState.errors.buyer_email && (
              <p className="text-xs text-red-500">{form.formState.errors.buyer_email.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="buyer_city">Your City</Label>
            <Input id="buyer_city" placeholder="Pune" {...form.register('buyer_city')} />
            {form.formState.errors.buyer_city && (
              <p className="text-xs text-red-500">{form.formState.errors.buyer_city.message}</p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="preferred_date">Preferred Visit Date</Label>
              <Input
                id="preferred_date"
                type="date"
                min={minDate}
                max={maxDateStr}
                {...form.register('preferred_date')}
              />
              {form.formState.errors.preferred_date && (
                <p className="text-xs text-red-500">{form.formState.errors.preferred_date.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Preferred Time</Label>
              <Select onValueChange={v => form.setValue('preferred_time', v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (10am – 1pm)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (1pm – 5pm)</SelectItem>
                  <SelectItem value="evening">Evening (5pm – 8pm)</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.preferred_time && (
                <p className="text-xs text-red-500">{form.formState.errors.preferred_time.message}</p>
              )}
            </div>
          </div>
          <Button
            type="button"
            className="w-full bg-[#0F4C5C] text-white hover:bg-[#0F4C5C]/90"
            onClick={async () => {
              const valid = await form.trigger(['buyer_name', 'buyer_phone', 'buyer_email', 'buyer_city', 'preferred_date', 'preferred_time'])
              if (valid) setStep(2)
            }}
          >
            Next: Your Preferences →
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label>Budget Range</Label>
            <Select onValueChange={v => form.setValue('budget_range', v as any)}>
              <SelectTrigger>
                <SelectValue placeholder="Select your budget" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(BUDGET_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.budget_range && (
              <p className="text-xs text-red-500">{form.formState.errors.budget_range.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="variant_interest">Which variant interests you? <span className="text-[#7A9AA3]">(optional)</span></Label>
            <Input
              id="variant_interest"
              placeholder="e.g. Top variant with sunroof"
              {...form.register('variant_interest')}
            />
          </div>
          <div className="space-y-3">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-[#0F4C5C]/30"
                {...form.register('finance_needed')}
              />
              <span className="text-sm text-[#0A2E37]">I need help with car loan / finance</span>
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-[#0F4C5C]/30"
                {...form.register('trade_in')}
              />
              <span className="text-sm text-[#0A2E37]">I have an old car to exchange / trade-in</span>
            </label>
          </div>

          <DealerPromiseBadge size="sm" />

          {error && (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
          )}

          <div className="flex gap-3">
            <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(1)}>
              ← Back
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#F4845F] text-[#0A2E37] hover:bg-[#E8673D] hover:text-[#0A2E37] font-semibold"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Booking...' : 'Confirm Booking'}
            </Button>
          </div>
          <p className="text-center text-xs text-[#7A9AA3]">
            By confirming, you agree that one verified dealer may contact you once.
          </p>
        </div>
      )}
    </form>
  )
}
