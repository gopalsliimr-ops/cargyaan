import { Suspense } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle, Clock } from 'lucide-react'

interface PageProps {
  searchParams: Promise<{ waitlist?: string; city?: string }>
}

async function ConfirmationContent({ searchParams }: PageProps) {
  const sp = await searchParams
  const isWaitlist = sp.waitlist === 'true'
  const city = sp.city ?? 'your city'

  if (isWaitlist) {
    return (
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
          <Clock className="h-8 w-8 text-amber-600" />
        </div>
        <h1 className="font-display text-2xl font-bold text-[#0A2E37]">You're on the Waitlist!</h1>
        <p className="mx-auto mt-4 max-w-sm text-[#7A9AA3]">
          CarGyaan is launching in <strong className="text-[#0A2E37]">{city}</strong> soon. We've saved your details and will
          contact you the moment we go live there.
        </p>
      </div>
    )
  }

  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(15,76,92,0.10)]">
        <CheckCircle className="h-8 w-8 text-[#0F4C5C]" />
      </div>
      <h1 className="font-display text-3xl font-bold text-[#0A2E37]">Visit Booked!</h1>
      <p className="mx-auto mt-4 max-w-sm text-[#7A9AA3]">
        Your visit is confirmed. <strong className="text-[#0A2E37]">One dealer</strong> will contact you to confirm the
        appointment. That's our promise — no spam, no multiple calls.
      </p>
      <div className="mx-auto mt-6 max-w-sm rounded-xl border border-[rgba(15,76,92,0.20)] bg-[rgba(15,76,92,0.05)] px-6 py-4">
        <p className="text-sm font-medium text-[#0F4C5C]">
          Expect a call from your assigned dealer within 2 business hours.
        </p>
      </div>
    </div>
  )
}

export default function ConfirmedPage({ searchParams }: PageProps) {
  return (
    <div className="mx-auto max-w-md py-12">
      <Suspense>
        <ConfirmationContent searchParams={searchParams} />
      </Suspense>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/cars">
          <Button variant="outline" className="w-full sm:w-auto">Browse More Cars</Button>
        </Link>
        <Link href="/shortlist">
          <Button variant="outline" className="w-full sm:w-auto">View Shortlist</Button>
        </Link>
      </div>
    </div>
  )
}
