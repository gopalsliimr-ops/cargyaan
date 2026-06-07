import type { Metadata } from 'next'
import { Fraunces, DM_Sans } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/nav'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CarGyaan — Find Your Next Car. One Dealer. No Spam.',
  description: 'Browse new cars from top brands. Book a visit with one verified dealer. No spam calls. Ever.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="bg-[#F7F5F2] font-body text-[#0A2E37] antialiased">
        <Nav />
        <main className="mx-auto max-w-[960px] px-8 py-8">{children}</main>
        <footer className="mt-16 border-t border-[#0F4C5C]/10 py-8 text-center text-sm text-[#7A9AA3]">
          © 2026 CarGyaan. One dealer. No spam. Ever.
        </footer>
      </body>
    </html>
  )
}
