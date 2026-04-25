'use client'

/**
 * Product Listing Page (/products)
 * - URL param ?category=Women|Men|Accessories filters the grid
 * - Sidebar filters (visual)
 * - Loading skeleton on mount
 */

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { products } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'
import ProductCardSkeleton from '@/components/ui/ProductCardSkeleton'
import ProductFilters from '@/components/ui/ProductFilters'

function ProductsInner() {
  const params = useSearchParams()
  const categoryParam = params.get('category')

  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam)
  const [selectedSort, setSelectedSort] = useState('featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  // Simulate loading
  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(t)
  }, [selectedCategory])

  // Sync URL param → filter
  useEffect(() => {
    setSelectedCategory(categoryParam)
  }, [categoryParam])

  // Filter products
  let filtered = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products

  // Sort
  if (selectedSort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (selectedSort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (selectedSort === 'newest') filtered = [...filtered].filter((p) => p.badge === 'NEW').concat(filtered.filter((p) => p.badge !== 'NEW'))

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Breadcrumb + heading */}
      <div className="mb-8">
        <p className="text-xs tracking-widest text-brand-400 uppercase mb-2">
          Home &nbsp;/&nbsp; {selectedCategory || 'All Products'}
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-light text-brand-950">
          {selectedCategory || 'All Products'}
        </h1>
        <p className="text-xs text-brand-400 mt-1">{filtered.length} items</p>
      </div>

      <div className="flex gap-10">
        {/* Sidebar — desktop */}
        <aside className="hidden lg:block w-52 shrink-0">
          <ProductFilters
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedSort={selectedSort}
            onSortChange={setSelectedSort}
          />
        </aside>

        {/* Main content */}
        <div className="flex-1">
          {/* Mobile filter bar */}
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="text-xs tracking-widest uppercase border border-brand-300 px-4 py-2 text-brand-700 hover:bg-brand-100 transition-colors"
            >
              Filters
            </button>
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="text-xs border border-brand-200 px-3 py-2 text-brand-700 bg-white focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-display text-3xl text-brand-400 font-light">No products found</p>
              <button
                onClick={() => setSelectedCategory(null)}
                className="mt-6 text-xs tracking-widest uppercase text-brand-600 hover:text-brand-950 underline underline-offset-2"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
            >
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFiltersOpen(false)} />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="absolute top-0 left-0 bottom-0 w-72 bg-white p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs tracking-widest uppercase font-medium text-brand-950">Filters</span>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-brand-500">✕</button>
            </div>
            <ProductFilters
              selectedCategory={selectedCategory}
              onCategoryChange={(c) => { setSelectedCategory(c); setMobileFiltersOpen(false) }}
              selectedSort={selectedSort}
              onSortChange={setSelectedSort}
            />
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-brand-400">Loading…</div>}>
      <ProductsInner />
    </Suspense>
  )
}
