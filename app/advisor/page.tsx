'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { VehicleCard } from '@/components/vehicle-card'
import { cn } from '@/lib/utils'
import type { AdvisorAnswers, AdvisorRecommendation } from '@/types'

const STORAGE_KEY = 'cg_advisor'

type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6

interface Question {
  key: keyof AdvisorAnswers
  label: string
  options: { value: string; label: string }[]
}

const QUESTIONS: Question[] = [
  {
    key: 'budget',
    label: "What's your total on-road budget?",
    options: [
      { value: 'under-8l',  label: 'Under ₹8L' },
      { value: '8-12l',     label: '₹8L – ₹12L' },
      { value: '12-18l',    label: '₹12L – ₹18L' },
      { value: '18-25l',    label: '₹18L – ₹25L' },
      { value: 'above-25l', label: 'Above ₹25L' },
    ],
  },
  {
    key: 'people',
    label: 'How many people typically travel with you?',
    options: [
      { value: 'just-me',     label: 'Just me' },
      { value: 'couple',      label: 'Me + partner' },
      { value: 'family-4',    label: 'Family of 4' },
      { value: 'family-6plus', label: '6 or more people' },
    ],
  },
  {
    key: 'usage',
    label: 'How do you mostly use your car?',
    options: [
      { value: 'city-only',       label: 'City driving only' },
      { value: 'mix',             label: 'Mix of city and highway' },
      { value: 'mostly-highway',  label: 'Mostly highway' },
    ],
  },
  {
    key: 'km_per_month',
    label: 'How many kilometres do you drive per month?',
    options: [
      { value: 'under-500',   label: 'Under 500 km' },
      { value: '500-1500',    label: '500 – 1500 km' },
      { value: 'above-1500',  label: 'Above 1500 km' },
    ],
  },
  {
    key: 'priority',
    label: 'What matters most to you in a car?',
    options: [
      { value: 'running-cost', label: 'Low running cost' },
      { value: 'features',     label: 'Latest features' },
      { value: 'safety',       label: 'Maximum safety' },
      { value: 'brand',        label: 'Brand reputation' },
    ],
  },
  {
    key: 'transmission',
    label: 'Manual or automatic?',
    options: [
      { value: 'manual',        label: 'Manual' },
      { value: 'automatic',     label: 'Automatic' },
      { value: 'no-preference', label: 'No preference' },
    ],
  },
]

const OPTION_LABELS: Record<string, Record<string, string>> = Object.fromEntries(
  QUESTIONS.map(q => [q.key, Object.fromEntries(q.options.map(o => [o.value, o.label]))])
)

interface StoredAdvisorState {
  answers: Partial<AdvisorAnswers>
  results?: AdvisorRecommendation[]
  conflict_explanation?: string | null
}

export default function AdvisorPage() {
  const [step, setStep] = useState<Step>(0)
  const [answers, setAnswers] = useState<Partial<AdvisorAnswers>>({})
  const [results, setResults] = useState<AdvisorRecommendation[] | null>(null)
  const [conflictExplanation, setConflictExplanation] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return
    try {
      const state: StoredAdvisorState = JSON.parse(stored)
      setAnswers(state.answers)
      if (state.results?.length) {
        setResults(state.results)
        setConflictExplanation(state.conflict_explanation ?? null)
        setStep(6 as Step)
      } else {
        const firstUnanswered = QUESTIONS.findIndex(q => !(q.key in state.answers))
        setStep((firstUnanswered === -1 ? 5 : firstUnanswered) as Step)
      }
    } catch {}
  }, [])

  function handleAnswer(key: keyof AdvisorAnswers, value: string) {
    const updated = { ...answers, [key]: value }
    setAnswers(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers: updated }))

    if (step < 5) {
      setStep((step + 1) as Step)
    } else {
      submitAnswers(updated as AdvisorAnswers)
    }
  }

  async function submitAnswers(finalAnswers: AdvisorAnswers) {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalAnswers),
      })
      if (!res.ok) throw new Error('Failed to get recommendations')
      const data = await res.json()
      setResults(data.recommendations)
      setConflictExplanation(data.conflict_explanation ?? null)
      setStep(6 as Step)
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        answers: finalAnswers,
        results: data.recommendations,
        conflict_explanation: data.conflict_explanation,
      }))
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function startOver() {
    setAnswers({})
    setResults(null)
    setConflictExplanation(null)
    setError(null)
    setStep(0)
    localStorage.removeItem(STORAGE_KEY)
  }

  const answeredKeys = QUESTIONS.slice(0, step).map(q => q.key)

  // Results screen
  if (step === 6 && results) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#0A2E37]">Your matches</h1>
            <p className="mt-1 text-sm text-[#7A9AA3]">Based on your answers — {results.length} cars recommended</p>
          </div>
          <Button variant="ghost" size="sm" onClick={startOver} className="text-[#7A9AA3] hover:text-[#0A2E37]">
            Start over
          </Button>
        </div>

        {conflictExplanation && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {conflictExplanation}
          </div>
        )}

        <div className="space-y-8">
          {results.map(({ vehicle, explanation }, i) => (
            <div key={vehicle.id} className="rounded-2xl border border-[#0F4C5C]/20 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0F4C5C] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-sm font-medium text-[#7A9AA3]">
                  {i === 0 ? 'Best match' : i === 1 ? 'Strong match' : 'Good match'}
                </span>
              </div>
              <VehicleCard vehicle={vehicle} />
              <p className="mt-4 text-sm leading-relaxed text-[#7A9AA3]">{explanation}</p>
              <div className="mt-4 flex gap-3">
                <Link href={`/cars/${vehicle.brand.toLowerCase()}/${vehicle.model.toLowerCase().replace(/\s+/g, '-')}`}>
                  <Button variant="outline" size="sm">View Details</Button>
                </Link>
                <Link href={`/book/${vehicle.id}`}>
                  <Button size="sm" className="bg-[#F4845F] text-[#0A2E37] hover:bg-[#E8673D] hover:text-[#0A2E37] font-semibold">
                    Book a Free Visit
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Loading screen
  if (loading) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center py-24 text-center">
        <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#0F4C5C] border-t-transparent" />
        <p className="font-display text-xl text-[#0A2E37]">Finding your best matches…</p>
        <p className="mt-2 text-sm text-[#7A9AA3]">Asking Gemini to write your personalised recommendations</p>
      </div>
    )
  }

  // Question flow
  const currentQuestion = QUESTIONS[step]

  return (
    <div className="mx-auto max-w-xl">
      {/* Progress chips — previous answers */}
      {answeredKeys.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {answeredKeys.map((key, i) => {
            const q = QUESTIONS[i]
            const val = answers[key]
            const label = val ? OPTION_LABELS[key]?.[val] : ''
            return (
              <button
                key={key}
                onClick={() => setStep(i as Step)}
                className="rounded-full border border-[#0F4C5C]/20 bg-[#0F4C5C]/5 px-3 py-1 text-xs text-[#0F4C5C] transition-colors hover:border-[#0F4C5C]/50"
              >
                {q.label.split('?')[0].split(' ').slice(-2).join(' ')}: <span className="font-medium">{label}</span> ✎
              </button>
            )
          })}
        </div>
      )}

      {/* Step indicator */}
      <p className="mb-2 text-xs font-medium uppercase tracking-widest text-[#7A9AA3]">
        Question {step + 1} of {QUESTIONS.length}
      </p>

      {/* Progress bar */}
      <div className="mb-8 h-1 w-full rounded-full bg-[#0F4C5C]/10">
        <div
          className="h-1 rounded-full bg-[#0F4C5C] transition-all duration-300"
          style={{ width: `${(step / QUESTIONS.length) * 100}%` }}
        />
      </div>

      <h2 className="mb-8 font-display text-2xl font-bold text-[#0A2E37]">{currentQuestion.label}</h2>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">{error}</p>
      )}

      <div className="grid gap-3">
        {currentQuestion.options.map(option => (
          <button
            key={option.value}
            onClick={() => handleAnswer(currentQuestion.key, option.value)}
            className={cn(
              'w-full rounded-xl border-2 bg-white px-5 py-4 text-left text-sm font-medium text-[#0A2E37] transition-all hover:border-[#0F4C5C]/50 hover:bg-[#0F4C5C]/5',
              answers[currentQuestion.key] === option.value
                ? 'border-[#0F4C5C] bg-[#0F4C5C]/5'
                : 'border-[#0F4C5C]/20'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
