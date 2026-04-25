'use client'

/**
 * ProductCard
 * - Displays product image with hover-swap effect
 * - Badge (NEW / SALE / BESTSELLER)
 * - Quick color swatch picker
 * - Links to product detail page
 */

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Product } from '@/data/products'

interface Props {
  product: Product
  /** Animate in with a delay (stagger effect in grids) */
  index?: number
}

export default function ProductCard({ product, index = 0 }: Props) {
  const [hovered, setHovered] = useState(false)
  const [activeColor, setActiveColor] = useState<string | null>(null)

  // Unique colors from variants
  const colors = Array.from(
    new Map(
      product.variants
        .filter((v) => v.color && v.colorHex)
        .map((v) => [v.color, v.colorHex])
    ).entries()
  )

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="group"
    >
      {/* Image wrapper */}
      <Link
        href={`/products/${product.id}`}
        className="block relative overflow-hidden bg-brand-100 aspect-[3/4]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={product.name}
      >
        {/* Primary image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-all duration-700 ease-in-out ${
            hovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />

        {/* Hover image */}
        <Image
          src={product.hoverImage}
          alt={`${product.name} alternate view`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-all duration-700 ease-in-out absolute inset-0 ${
            hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-[10px] tracking-widest uppercase px-2 py-1 font-medium ${
              product.badge === 'SALE'
                ? 'bg-brand-950 text-white'
                : product.badge === 'BESTSELLER'
                ? 'bg-gold-500 text-white'
                : 'bg-white text-brand-950 border border-brand-200'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Quick-shop overlay on hover */}
        <div
          className={`absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm py-3 px-4
            transition-all duration-300 ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
        >
          <span className="text-xs tracking-widest uppercase text-brand-950 font-medium">
            View Details
          </span>
        </div>
      </Link>

      {/* Info */}
      <div className="mt-3 space-y-1.5">
        {/* Name + price row */}
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/products/${product.id}`}
            className="font-display text-lg leading-tight text-brand-900 hover:text-gold-600 transition-colors"
          >
            {product.name}
          </Link>
          <div className="flex flex-col items-end shrink-0">
            <span className="text-sm font-medium text-brand-950">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-brand-400 line-through">${product.originalPrice}</span>
            )}
          </div>
        </div>

        {/* Sub-category */}
        <p className="text-[11px] tracking-wider uppercase text-brand-400">{product.subCategory}</p>

        {/* Color swatches */}
        {colors.length > 0 && (
          <div className="flex gap-1.5 pt-1">
            {colors.map(([color, hex]) => (
              <button
                key={color}
                title={color as string}
                onClick={() => setActiveColor(color as string)}
                className={`w-4 h-4 rounded-full border transition-all duration-150 ${
                  activeColor === color ? 'scale-125 border-brand-600' : 'border-brand-300 hover:scale-110'
                }`}
                style={{ backgroundColor: hex as string }}
                aria-label={color as string}
              />
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}
