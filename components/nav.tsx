'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Heart, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useShortlist } from '@/hooks/use-shortlist'

export function Nav() {
  const { count } = useShortlist()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={cn(
      'sticky top-0 z-50 transition-all duration-300',
      scrolled
        ? 'border-b border-[rgba(15,76,92,0.10)] bg-white/95 shadow-[0_1px_12px_rgba(15,76,92,0.06)] backdrop-blur-sm'
        : 'border-b border-transparent bg-[#F7F5F2]'
    )}>
      <div className="mx-auto flex max-w-[960px] items-center justify-between px-8 py-4">
        <Link href="/" className="font-display text-xl font-bold text-[#0A2E37] transition-opacity hover:opacity-80">
          Car<span className="text-[#0F4C5C]">Gyaan</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/advisor"
            className={cn(
              'flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
              pathname === '/advisor'
                ? 'bg-[#0F4C5C] text-white'
                : 'text-[#0F4C5C] hover:bg-[#0F4C5C]/10'
            )}
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI Advisor
          </Link>

          <Link
            href="/cars"
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
              pathname === '/cars' || pathname.startsWith('/cars/')
                ? 'bg-[#0F4C5C]/10 text-[#0F4C5C]'
                : 'text-[#0A2E37] hover:bg-[#0F4C5C]/10'
            )}
          >
            Browse Cars
          </Link>

          <Link
            href="/shortlist"
            className={cn(
              'relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
              pathname === '/shortlist'
                ? 'bg-[#0F4C5C]/10 text-[#0F4C5C]'
                : 'text-[#0A2E37] hover:bg-[#0F4C5C]/10'
            )}
          >
            <Heart className="h-4 w-4" />
            <span>Shortlist</span>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F4845F] text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}
