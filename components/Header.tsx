'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '#services',     label: 'Services' },
  { href: '#projets',      label: 'Projets' },
  { href: '#temoignages',  label: 'Témoignages' },
  { href: '#a-propos',     label: 'À propos' },
  { href: '#contact',      label: 'Contact' },
]

export default function Header() {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = () => setMobileOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#07070C]/85 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_1px_0_rgba(52,211,153,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[66px] flex items-center justify-between">

        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative w-7 h-7 rounded-lg overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-hd-accent to-hd-accent-dark" />
            <span className="absolute inset-0 flex items-center justify-center text-black font-black text-xs leading-none">H</span>
          </div>
          <span className="text-hd-text font-bold text-[15px] tracking-[-0.02em]">
            H<span className="text-hd-accent">DEVS</span>
          </span>
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="hidden md:flex items-center">
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full transition-all duration-300 ${
            scrolled ? '' : ''
          }`}>
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="relative px-3.5 py-1.5 rounded-full text-hd-muted hover:text-hd-text transition-colors duration-200 text-[13px] font-medium tracking-[-0.01em]"
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>

        {/* ── Desktop CTA ── */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="#contact"
            className="relative inline-flex items-center gap-2 bg-hd-accent hover:bg-hd-accent-dark text-black font-semibold px-5 py-2 rounded-full text-[13px] tracking-[-0.01em] transition-all duration-200 shadow-[0_0_20px_rgba(52,211,153,0.2)] hover:shadow-[0_0_30px_rgba(52,211,153,0.35)] overflow-hidden group"
          >
            <span className="btn-shimmer absolute inset-0 pointer-events-none" />
            Démarrer un projet
            <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* ── Mobile toggle ── */}
        <button
          className="md:hidden p-2 -mr-2 text-hd-muted hover:text-hd-text transition-colors"
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {mobileOpen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#07070C]/96 backdrop-blur-2xl border-t border-white/[0.06] px-6 py-5 flex flex-col gap-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="text-hd-muted hover:text-hd-text hover:bg-white/[0.04] transition-all duration-200 py-3 px-3 rounded-xl text-[15px] font-medium border-b border-white/[0.04] last:border-b-0"
            >
              {label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex items-center justify-center gap-2 bg-hd-accent hover:bg-hd-accent-dark text-black font-semibold py-3 rounded-full text-[15px] transition-all duration-200"
          >
            Démarrer un projet
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  )
}
