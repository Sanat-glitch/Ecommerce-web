'use client'

/**
 * Product Detail Page — /products/[id]
 * - Image gallery with thumbnail rail
 * - Size + color variant selector
 * - "View in Store" and "WhatsApp Inquiry" CTAs (no checkout)
 * - Related products strip
 */

import { useState, use } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { products } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'

// Build static params so Next.js knows which slugs to pre-render
export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = products.find((p) => p.id === id)
  if (!product) notFound()

  // Gallery: primary + hover image as two slides
  const images = [product.image, product.hoverImage]
  const [activeImg, setActiveImg] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [addedToWishlist, setAddedToWishlist] = useState(false)

  // Unique sizes & colors from variants
  const sizes = Array.from(new Set(product.variants.filter((v) => v.size).map((v) => v.size!)))
  const colors = Array.from(
    new Map(product.variants.filter((v) => v.color && v.colorHex).map((v) => [v.color!, v.colorHex!])).entries()
  )

  // Related products — same category, different id
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  // WhatsApp message
  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in the "${product.name}" (£${product.price})${selectedSize ? `, Size: ${selectedSize}` : ''}${selectedColor ? `, Colour: ${selectedColor}` : ''}. Could you assist?`
  )
  const whatsappUrl = `https://wa.me/15550001234?text=${whatsappMsg}`

  return (
    <>
      {/* ── Breadcrumb ─────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="text-xs tracking-widest text-brand-400 uppercase flex gap-2">
          <Link href="/" className="hover:text-brand-700 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-brand-700 transition-colors">Products</Link>
          <span>/</span>
          <Link href={`/products?category=${product.category}`} className="hover:text-brand-700 transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-brand-700">{product.name}</span>
        </nav>
      </div>

      {/* ── Main product layout ─────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* LEFT — Image gallery */}
          <div className="flex gap-4">
            {/* Thumbnail rail (desktop) */}
            <div className="hidden md:flex flex-col gap-3 w-20 shrink-0">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative aspect-[3/4] overflow-hidden border-2 transition-all duration-200 ${
                    activeImg === i ? 'border-brand-800' : 'border-transparent opacity-60 hover:opacity-90'
                  }`}
                >
                  <Image src={src} alt={`${product.name} view ${i + 1}`} fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div className="flex-1">
              <div
                className="relative aspect-[3/4] overflow-hidden bg-brand-100 cursor-zoom-in"
                onClick={() => setZoomOpen(true)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImg}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={images[activeImg]}
                      alt={product.name}
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Badge */}
                {product.badge && (
                  <span className={`absolute top-4 left-4 text-[10px] tracking-widest uppercase px-2 py-1 font-medium ${
                    product.badge === 'SALE' ? 'bg-brand-950 text-white'
                    : product.badge === 'BESTSELLER' ? 'bg-gold-500 text-white'
                    : 'bg-white text-brand-950 border border-brand-200'
                  }`}>
                    {product.badge}
                  </span>
                )}

                {/* Zoom hint */}
                <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm px-2 py-1 text-[10px] tracking-wider uppercase text-brand-600">
                  Click to zoom
                </div>
              </div>

              {/* Dot indicators mobile */}
              <div className="flex justify-center gap-2 mt-3 md:hidden">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${activeImg === i ? 'bg-brand-800 w-4' : 'bg-brand-300'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Product info */}
          <div className="lg:pt-4">
            {/* Category / Sub */}
            <p className="text-xs tracking-[0.3em] uppercase text-brand-400 mb-3">
              {product.category} &nbsp;·&nbsp; {product.subCategory}
            </p>

            {/* Name */}
            <h1 className="font-display text-4xl md:text-5xl font-light text-brand-950 leading-tight mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-medium text-brand-950">${product.price}</span>
              {product.originalPrice && (
                <span className="text-base text-brand-400 line-through">${product.originalPrice}</span>
              )}
              {product.originalPrice && (
                <span className="text-xs tracking-wider text-red-600 font-medium uppercase">
                  Save ${product.originalPrice - product.price}
                </span>
              )}
            </div>

            {/* Gold divider */}
            <div className="w-12 h-px bg-gold-500 mb-6" />

            {/* Description */}
            <p className="text-sm text-brand-600 leading-relaxed mb-8">{product.description}</p>

            {/* Color selector */}
            {colors.length > 0 && (
              <div className="mb-6">
                <p className="text-xs tracking-widest uppercase text-brand-700 font-medium mb-3">
                  Colour {selectedColor && <span className="text-brand-400 font-normal">— {selectedColor}</span>}
                </p>
                <div className="flex gap-3">
                  {colors.map(([color, hex]) => (
                    <button
                      key={color}
                      title={color}
                      onClick={() => setSelectedColor(selectedColor === color ? null : color)}
                      className={`w-8 h-8 rounded-full border-2 transition-all duration-150 ${
                        selectedColor === color
                          ? 'border-brand-800 scale-110 shadow-md'
                          : 'border-brand-200 hover:scale-105 hover:border-brand-400'
                      }`}
                      style={{ backgroundColor: hex }}
                      aria-label={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            {sizes.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs tracking-widest uppercase text-brand-700 font-medium">
                    Size {selectedSize && <span className="text-brand-400 font-normal">— {selectedSize}</span>}
                  </p>
                  <button className="text-xs text-brand-400 hover:text-brand-700 underline underline-offset-2 transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                      className={`min-w-[48px] px-3 py-2 text-xs tracking-wide border transition-all duration-150 ${
                        selectedSize === size
                          ? 'bg-brand-950 text-white border-brand-950'
                          : 'bg-white text-brand-700 border-brand-300 hover:border-brand-700 hover:text-brand-950'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ── CTA Buttons ─────────────────── */}
            <div className="space-y-3 mb-8">
              {/* WhatsApp Inquiry — primary CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-brand-950 text-white text-xs tracking-widest uppercase py-4 px-6 hover:bg-brand-800 transition-colors duration-200 group"
              >
                {/* WhatsApp icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="opacity-80 group-hover:opacity-100">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Inquiry
              </a>

              {/* View in Store — secondary CTA */}
              <Link
                href="/stores"
                className="w-full flex items-center justify-center gap-3 border border-brand-400 text-brand-800 text-xs tracking-widest uppercase py-4 px-6 hover:bg-brand-100 hover:border-brand-700 transition-colors duration-200"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                View in Store
              </Link>

              {/* Wishlist */}
              <button
                onClick={() => setAddedToWishlist(!addedToWishlist)}
                className={`w-full flex items-center justify-center gap-2 text-xs tracking-widest uppercase py-3 transition-colors duration-200 ${
                  addedToWishlist ? 'text-red-600' : 'text-brand-400 hover:text-brand-700'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill={addedToWishlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                {addedToWishlist ? 'Saved to Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Product details accordion */}
            <div className="border-t border-brand-200 pt-6 space-y-4">
              {[
                { title: 'Material & Care', content: 'Dry clean only. Store folded in a breathable cotton bag away from direct sunlight. Do not tumble dry.' },
                { title: 'Fit & Sizing', content: 'True to size. Model is 5\'10" and wears a size S. For a relaxed fit, size up one.' },
                { title: 'Delivery & Returns', content: 'Complimentary standard delivery on orders over $150. Free returns within 30 days.' },
              ].map(({ title, content }) => (
                <AccordionItem key={title} title={title} content={content} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Products ───────────────────── */}
      {related.length > 0 && (
        <section className="bg-brand-50 py-20 border-t border-brand-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-xs tracking-[0.35em] uppercase text-brand-400 mb-3 gold-line">You May Also Like</p>
              <h2 className="font-display text-4xl font-light text-brand-950">Related Pieces</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Zoom lightbox ─────────────────────── */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-2xl w-full aspect-[3/4]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[activeImg]}
                alt={product.name}
                fill
                className="object-contain"
                sizes="800px"
              />
            </motion.div>
            <button
              className="absolute top-6 right-6 text-white/60 hover:text-white text-xs tracking-widest uppercase"
              onClick={() => setZoomOpen(false)}
            >
              Close ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Small accordion sub-component ─────────────
function AccordionItem({ title, content }: { title: string; content: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-brand-100 pb-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="text-xs tracking-widest uppercase text-brand-800 font-medium">{title}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-brand-400 text-lg leading-none"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden text-sm text-brand-500 leading-relaxed mt-3"
          >
            {content}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
