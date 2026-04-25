'use client'

/**
 * TrendingProducts
 * Horizontal scroll on mobile, 4-col grid on desktop
 * Shows featured products from mock data
 */

import { motion } from 'framer-motion'
import Link from 'next/link'
import { products } from '@/data/products'
import ProductCard from './ProductCard'

export default function TrendingProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <section className="py-20 bg-brand-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-brand-400 mb-3 gold-line">Curated for you</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-brand-950">
              Trending Now
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase text-brand-600 hover:text-brand-950 transition-colors border-b border-brand-400 hover:border-brand-950 pb-0.5"
          >
            View All
          </Link>
        </motion.div>

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Mobile "View All" */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/products"
            className="inline-block border border-brand-400 text-brand-800 text-xs tracking-widest uppercase px-8 py-3 hover:bg-brand-200 transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  )
}
