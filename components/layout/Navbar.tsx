'use client'

/**
 * Navbar
 * - Fixed top bar with logo, category nav, icons
 * - Dropdown mega-menu on hover for each category
 * - Mobile: hamburger slide-in drawer
 */

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { categories } from '@/data/products'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartCount] = useState(2) // mock cart count

  // Add shadow once user scrolls past hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-sm' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        {/* Announcement bar */}
        <div className="bg-brand-950 text-brand-200 text-center py-2 text-xs tracking-widest uppercase">
          Complimentary shipping on orders over $150 &nbsp;·&nbsp; New Arrivals In-Store
        </div>

        {/* Main nav row */}
        <div className="border-b border-brand-200">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

            {/* Left: nav links */}
            <nav className="hidden lg:flex items-center gap-8">
              {categories.map((cat) => (
                <div
                  key={cat.label}
                  className="relative"
                  onMouseEnter={() => setActiveCategory(cat.label)}
                  onMouseLeave={() => setActiveCategory(null)}
                >
                  <Link href={cat.href} className="nav-link py-5 block">
                    {cat.label}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {activeCategory === cat.label && cat.sub.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 bg-white border border-brand-200 shadow-lg min-w-[160px] py-3"
                      >
                        {cat.sub.map((sub) => (
                          <Link
                            key={sub}
                            href={`/products?category=${cat.label}&sub=${sub}`}
                            className="block px-5 py-2 text-xs tracking-wider uppercase text-brand-600 hover:text-brand-950 hover:bg-brand-50 transition-colors"
                          >
                            {sub}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Centre: wordmark logo */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 font-display text-2xl tracking-[0.25em] text-brand-950 font-light"
            >
              MAISON
            </Link>

            {/* Right: icons */}
            <div className="flex items-center gap-5 ml-auto">
              {/* Search */}
              <button aria-label="Search" className="text-brand-700 hover:text-brand-950 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </button>

              {/* Cart */}
              <Link href="#" aria-label="Cart" className="relative text-brand-700 hover:text-brand-950 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-gold-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile hamburger */}
              <button
                className="lg:hidden text-brand-700 hover:text-brand-950 transition-colors"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ─────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-white z-50 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-brand-200">
                <span className="font-display text-xl tracking-[0.2em] text-brand-950">MAISON</span>
                <button onClick={() => setMobileOpen(false)} className="text-brand-600">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-6 px-6 space-y-6">
                {categories.map((cat) => (
                  <div key={cat.label}>
                    <Link
                      href={cat.href}
                      onClick={() => setMobileOpen(false)}
                      className="block text-xs tracking-widest uppercase text-brand-950 font-medium mb-2"
                    >
                      {cat.label}
                    </Link>
                    {cat.sub.map((sub) => (
                      <Link
                        key={sub}
                        href={`/products?category=${cat.label}&sub=${sub}`}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 pl-3 text-xs tracking-wider text-brand-500 hover:text-brand-800 transition-colors"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Spacer so content doesn't hide behind fixed nav */}
      <div className="h-[88px]" />
    </>
  )
}
