'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Camera, History, Info, BookOpen, Menu, X, Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/detect',  label: 'Deteksi',  icon: Camera   },
  { href: '/history', label: 'Riwayat',  icon: History  },
  { href: '/tips',    label: 'Tips Simpan', icon: BookOpen },
  { href: '/about',   label: 'Tentang AI', icon: Info    },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
          scrolled
            ? 'bg-cream/90 backdrop-blur-md border-b border-green-fresh/10 shadow-card'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-green-pale flex items-center justify-center
                            group-hover:bg-green-pale/80 transition-colors">
              <Leaf size={16} className="text-green-fresh" />
            </div>
            <span className="font-serif font-bold text-lg text-green-deep tracking-tight">
              Fresh<span className="text-green-fresh">Check</span>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-fresh animate-pulse-dot" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                  pathname === href
                    ? 'bg-green-pale text-green-mid'
                    : 'text-brown-muted hover:text-green-deep hover:bg-cream-dark'
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/detect" className="btn-primary text-sm px-5 py-2.5">
              <Camera size={15} />
              Mulai Scan
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl text-brown-muted hover:bg-cream-dark transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-brown/20 backdrop-blur-sm transition-opacity duration-300',
            mobileOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={cn(
            'absolute top-0 right-0 bottom-0 w-72 bg-cream border-l border-green-fresh/10',
            'flex flex-col pt-20 pb-8 px-6 transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                  pathname === href
                    ? 'bg-green-pale text-green-mid'
                    : 'text-brown-muted hover:bg-cream-dark hover:text-green-deep'
                )}
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto">
            <Link href="/detect" className="btn-primary w-full justify-center">
              <Camera size={15} />
              Mulai Scan
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
