'use client'

/**
 * HeroSection
 * Full-viewport editorial hero with layered text animations
 * and a subtle parallax feel via Framer Motion.
 */

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden bg-brand-900">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
        alt="MAISON hero editorial"
        fill
        priority
        className="object-cover object-center opacity-60"
        sizes="100vw"
      />

      {/* Gradient overlay — darkens bottom for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end pb-16 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto left-0 right-0">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/70 text-xs tracking-[0.35em] uppercase mb-4 gold-line"
        >
          Spring / Summer Collection
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-light leading-[0.95] mb-6"
        >
          Dressed
          <br />
          <span className="italic text-gold-300">for every</span>
          <br />
          chapter.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="text-white/60 text-sm tracking-wide max-w-sm mb-10 leading-relaxed"
        >
          New season arrivals in fine merino, cashmere, and silk — crafted for the wardrobe
          that outlasts trends.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="flex flex-wrap gap-4"
        >
          <Link
            href="/products"
            className="inline-block bg-white text-brand-950 text-xs tracking-widest uppercase px-8 py-4 hover:bg-brand-100 transition-colors duration-200"
          >
            Shop Now
          </Link>
          <Link
            href="/about"
            className="inline-block border border-white/60 text-white text-xs tracking-widest uppercase px-8 py-4 hover:bg-white/10 transition-colors duration-200"
          >
            Our Story
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase rotate-90 origin-center mb-3">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-px h-10 bg-white/30"
        />
      </motion.div>
    </section>
  )
}
