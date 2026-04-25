'use client'

/**
 * Store Locator Page — /stores
 * - Static store cards with address, hours, phone
 * - Static SVG world-map placeholder with location pins
 * - "Get Directions" links (opens Google Maps)
 * - WhatsApp contact per store
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { storeLocations } from '@/data/products'

// Helper: open Google Maps directions
function mapsUrl(address: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
}

export default function StoresPage() {
  const [activeStore, setActiveStore] = useState<number>(1)
  const active = storeLocations.find((s) => s.id === activeStore)!

  return (
    <>
      {/* ── Page header ───────────────────────── */}
      <section className="bg-brand-950 py-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs tracking-[0.4em] uppercase text-brand-400 mb-4"
        >
          Visit Us In Person
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-5xl md:text-6xl text-white font-light"
        >
          Our Stores
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-brand-400 text-sm mt-4 tracking-wide"
        >
          Four flagship locations across New York, Los Angeles, London & Sydney
        </motion.p>
      </section>

      {/* ── Map + store list ──────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-5 gap-10">

        {/* Store list — left column */}
        <div className="lg:col-span-2 space-y-4">
          {storeLocations.map((store, i) => (
            <motion.button
              key={store.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setActiveStore(store.id)}
              className={`w-full text-left p-6 border transition-all duration-200 ${
                activeStore === store.id
                  ? 'border-brand-950 bg-brand-950 text-white'
                  : 'border-brand-200 bg-white hover:border-brand-500'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={`text-xs tracking-widest uppercase font-medium mb-2 ${
                    activeStore === store.id ? 'text-gold-400' : 'text-brand-400'
                  }`}>
                    Store {String(store.id).padStart(2, '0')}
                  </p>
                  <h3 className={`font-display text-lg font-light leading-tight ${
                    activeStore === store.id ? 'text-white' : 'text-brand-950'
                  }`}>
                    {store.name}
                  </h3>
                </div>
                {activeStore === store.id && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-gold-400 text-xl mt-1"
                  >
                    ◆
                  </motion.span>
                )}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Map area + store detail — right column */}
        <div className="lg:col-span-3 space-y-6">
          {/* Static map placeholder with pins */}
          <div className="relative bg-brand-100 border border-brand-200 overflow-hidden" style={{ aspectRatio: '16/9' }}>
            {/* World map SVG skeleton — decorative */}
            <svg
              viewBox="0 0 800 450"
              className="w-full h-full opacity-20"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Continents (simplified paths) */}
              <g fill="#5c5043">
                {/* North America */}
                <path d="M80,80 L180,70 L200,120 L170,180 L130,200 L90,170 L70,130 Z" />
                {/* South America */}
                <path d="M130,220 L180,210 L200,260 L190,320 L150,360 L120,300 L110,250 Z" />
                {/* Europe */}
                <path d="M340,60 L400,55 L420,90 L400,120 L350,110 L330,85 Z" />
                {/* Africa */}
                <path d="M340,130 L400,125 L420,200 L400,300 L350,310 L320,250 L330,170 Z" />
                {/* Asia */}
                <path d="M420,50 L600,45 L640,100 L620,160 L560,170 L480,150 L440,120 L420,80 Z" />
                {/* Australia */}
                <path d="M580,250 L660,245 L680,300 L650,340 L590,330 L570,290 Z" />
              </g>
            </svg>

            {/* Pin markers for each store */}
            {[
              { id: 1, label: 'NYC', x: '21%', y: '35%' },
              { id: 2, label: 'LA',  x: '14%', y: '42%' },
              { id: 3, label: 'LDN', x: '44%', y: '28%' },
              { id: 4, label: 'SYD', x: '80%', y: '70%' },
            ].map((pin) => (
              <button
                key={pin.id}
                onClick={() => setActiveStore(pin.id)}
                className="absolute -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: pin.x, top: pin.y }}
                aria-label={pin.label}
              >
                {/* Pin circle */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-medium tracking-wide transition-all duration-200 shadow-lg ${
                  activeStore === pin.id
                    ? 'bg-brand-950 text-gold-400 scale-125'
                    : 'bg-white text-brand-800 border border-brand-300 group-hover:scale-110'
                }`}>
                  {pin.label}
                </div>
                {/* Pulse ring when active */}
                {activeStore === pin.id && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-gold-500"
                    animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeOut' }}
                  />
                )}
              </button>
            ))}

            {/* Map label */}
            <div className="absolute bottom-3 left-3 text-[10px] tracking-widest uppercase text-brand-400">
              Global Locations
            </div>
          </div>

          {/* Active store detail card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStore}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="border border-brand-200 bg-white p-8"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold-600 mb-1">Flagship Store</p>
                  <h2 className="font-display text-2xl font-light text-brand-950">{active.name}</h2>
                </div>
                <div className="w-10 h-10 bg-brand-950 flex items-center justify-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                {/* Address */}
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-brand-400 mb-2">Address</p>
                  <p className="text-sm text-brand-700 leading-relaxed">{active.address}</p>
                </div>
                {/* Hours */}
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-brand-400 mb-2">Hours</p>
                  <p className="text-sm text-brand-700 leading-relaxed">{active.hours}</p>
                </div>
                {/* Phone */}
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-brand-400 mb-2">Phone</p>
                  <a href={`tel:${active.phone}`} className="text-sm text-brand-700 hover:text-brand-950 transition-colors">
                    {active.phone}
                  </a>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={mapsUrl(active.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-950 text-white text-xs tracking-widest uppercase px-6 py-3 hover:bg-brand-800 transition-colors"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                  </svg>
                  Get Directions
                </a>

                <a
                  href={`https://wa.me/15550001234?text=${encodeURIComponent(`Hi, I'd like to enquire about visiting your ${active.name} store.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-brand-300 text-brand-700 text-xs tracking-widest uppercase px-6 py-3 hover:bg-brand-50 hover:border-brand-600 transition-colors"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Store
                </a>

                <a
                  href={`tel:${active.phone}`}
                  className="inline-flex items-center gap-2 border border-brand-300 text-brand-700 text-xs tracking-widest uppercase px-6 py-3 hover:bg-brand-50 hover:border-brand-600 transition-colors"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.92 16z"/>
                  </svg>
                  Call Store
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── In-store services ─────────────────── */}
      <section className="bg-brand-50 border-t border-brand-200 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.35em] uppercase text-brand-400 mb-3">In every store</p>
            <h2 className="font-display text-4xl font-light text-brand-950">What to Expect</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: '◈', title: 'Personal Styling', sub: 'Book a 1-on-1 session with our stylists' },
              { icon: '◉', title: 'Alterations', sub: 'In-house tailoring on all purchases' },
              { icon: '◇', title: 'Gift Wrapping', sub: 'Complimentary wrapping year-round' },
              { icon: '○', title: 'Loyalty Programme', sub: 'Earn points on every in-store visit' },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="space-y-2"
              >
                <span className="text-2xl text-gold-500 block">{s.icon}</span>
                <h4 className="text-xs tracking-widest uppercase text-brand-900 font-medium">{s.title}</h4>
                <p className="text-xs text-brand-400 leading-relaxed">{s.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA strip ─────────────────────────── */}
      <section className="bg-brand-950 py-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl text-white font-light mb-4">
            Can't visit in person?
          </h2>
          <p className="text-brand-400 text-sm mb-8 tracking-wide">
            Browse our full collection online and inquire via WhatsApp for personalised advice.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/products"
              className="inline-block bg-white text-brand-950 text-xs tracking-widest uppercase px-8 py-4 hover:bg-brand-100 transition-colors"
            >
              Shop Online
            </Link>
            <a
              href="https://wa.me/15550001234"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-white/40 text-white text-xs tracking-widest uppercase px-8 py-4 hover:bg-white/10 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </section>
    </>
  )
}
