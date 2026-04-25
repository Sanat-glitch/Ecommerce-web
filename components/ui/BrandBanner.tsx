'use client'

/**
 * BrandBanner
 * Full-width editorial strip with a brand promise + CTA
 */

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

export default function BrandBanner() {
  return (
    <section className="relative h-[420px] md:h-[520px] overflow-hidden bg-brand-800">
      <Image
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80"
        alt="MAISON atelier"
        fill
        className="object-cover opacity-40"
        sizes="100vw"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-white/50 text-xs tracking-[0.4em] uppercase mb-4"
        >
          Since 1994
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-4xl md:text-6xl text-white font-light italic max-w-2xl leading-tight mb-8"
        >
          "Craft is the detail no one notices until it's gone."
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link
            href="/about"
            className="inline-block border border-white/60 text-white text-xs tracking-widest uppercase px-8 py-4 hover:bg-white hover:text-brand-950 transition-all duration-300"
          >
            Our Story
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
