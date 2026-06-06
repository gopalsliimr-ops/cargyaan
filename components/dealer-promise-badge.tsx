import { ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DealerPromiseBadgeProps {
  className?: string
  size?: 'sm' | 'md'
}

export function DealerPromiseBadge({ className, size = 'md' }: DealerPromiseBadgeProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 text-teal-700',
        size === 'sm' ? 'px-3 py-2 text-xs' : 'px-4 py-3 text-sm',
        className
      )}
    >
      <ShieldCheck className={cn('shrink-0', size === 'sm' ? 'h-4 w-4' : 'h-5 w-5')} />
      <span className="font-medium">
        One dealer will contact you. No spam. Ever.
      </span>
    </div>
  )
}
