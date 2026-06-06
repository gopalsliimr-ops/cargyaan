'use client'

import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useShortlist } from '@/hooks/use-shortlist'
import { cn } from '@/lib/utils'

interface ShortlistButtonProps {
  vehicleId: string
  className?: string
}

export function ShortlistButton({ vehicleId, className }: ShortlistButtonProps) {
  const { toggle, isShortlisted } = useShortlist()
  const saved = isShortlisted(vehicleId)

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={e => {
        e.preventDefault()
        e.stopPropagation()
        toggle(vehicleId)
      }}
      aria-label={saved ? 'Remove from shortlist' : 'Add to shortlist'}
      className={cn('h-11 w-11 rounded-full', className)}
    >
      <Heart
        className={cn('h-4 w-4', saved ? 'fill-red-500 text-red-500' : 'text-slate-400')}
      />
    </Button>
  )
}
