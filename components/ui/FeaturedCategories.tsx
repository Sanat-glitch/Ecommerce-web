'use client'

/**
 * FeaturedCategories
 * Three editorial image tiles for Women / Men / Accessories
 */

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

const cats = [
  {
    label: 'Women',
    sub: 'New Season',
    href: '/products?category=Women',
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900&q=80',
  },
  {
    label: 'Men',
    sub: 'Tailored Essentials',
    href: '/products?category=Men',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80',
  },
  {
    label: 'Accessories',
    sub: 'The Finishing Touch',
    href: '/products?category=Accessories',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=80',
  },
]

export default function FeaturedCategories() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <p className="text-xs tracking-[0.35em] uppercase text-brand-400 mb-3 gold-line">Collections</p>
        <h2 className="font-display text-4xl md:text-5xl font-light text-brand-950">
          Shop by Category
        </h2>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cats.map((cat, i) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          >
            <Link href={cat.href} className="group block relative overflow-hidden aspect-[3/4] bg-brand-200">
              <Image
                src={cat.image}
                alt={cat.label}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
              />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Text */}
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-white/60 text-xs tracking-widest uppercase mb-1">{cat.sub}</p>
                <h3 className="font-display text-3xl text-white font-light">{cat.label}</h3>
                {/* Underline reveal on hover */}
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-white/80 text-xs tracking-widest uppercase">Shop Now</span>
                  <motion.span
                    className="inline-block h-px bg-white/80"
                    initial={{ width: 0 }}
                    whileHover={{ width: 32 }}
                    style={{ width: 16 }}
                  />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
