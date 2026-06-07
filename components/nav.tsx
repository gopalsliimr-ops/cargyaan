'use client'

import Link from 'next/link'
import { Heart, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useShortlist } from '@/hooks/use-shortlist'

export function Nav() {
  const { count } = useShortlist()

  return (
    <header className="sticky top-0 z-50 border-b border-[#0F4C5C]/10 bg-[#F7F5F2]/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[960px] items-center justify-between px-8 py-3">
        <Link href="/" className="font-display text-xl font-bold text-[#0A2E37]">
          Car<span className="text-[#0F4C5C]">Gyaan</span>
        </Link>
        <nav className="flex items-center gap-1">
          <Link href="/advisor">
            <Button variant="ghost" size="sm" className="text-[#0F4C5C] hover:bg-[#0F4C5C]/10">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              AI Advisor
            </Button>
          </Link>
          <Link href="/cars">
            <Button variant="ghost" size="sm" className="text-[#0A2E37] hover:bg-[#0F4C5C]/10">
              Browse Cars
            </Button>
          </Link>
          <Link href="/shortlist">
            <Button variant="ghost" size="sm" className="relative text-[#0A2E37] hover:bg-[#0F4C5C]/10">
              <Heart className="h-4 w-4" />
              <span className="ml-1">Shortlist</span>
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F4845F] text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
