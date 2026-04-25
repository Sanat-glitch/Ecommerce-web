'use client'

/**
 * ProductFilters
 * Sidebar / drawer filter UI (visual only — filter logic is illustrative)
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  selectedCategory: string | null
  onCategoryChange: (c: string | null) => void
  selectedSort: string
  onSortChange: (s: string) => void
}

const CATEGORIES = ['Women', 'Men', 'Accessories']
const SUB_CATS: Record<string, string[]> = {
  Women: ['Outerwear', 'Dresses', 'Trousers', 'Knitwear'],
  Men: ['Tailoring', 'Shirts', 'Trousers', 'Knitwear'],
  Accessories: ['Bags', 'Scarves', 'Footwear'],
}
const PRICE_RANGES = ['Under $100', '$100 – $200', '$200 – $300', 'Over $300']
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
]

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b border-brand-200 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-xs tracking-widest uppercase text-brand-800 font-medium mb-3"
      >
        {title}
        <span className="text-brand-400">{open ? '−' : '+'}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ProductFilters({ selectedCategory, onCategoryChange, selectedSort, onSortChange }: Props) {
  const [selectedPrice, setSelectedPrice] = useState<string | null>(null)
  const [selectedSub, setSelectedSub] = useState<string | null>(null)

  const subCats = selectedCategory ? SUB_CATS[selectedCategory] || [] : []

  return (
    <aside className="w-full">
      {/* Sort */}
      <div className="mb-4">
        <label className="text-xs tracking-widest uppercase text-brand-600 block mb-2">Sort By</label>
        <select
          value={selectedSort}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full border border-brand-200 text-xs text-brand-800 px-3 py-2 bg-white focus:outline-none focus:border-brand-500 tracking-wide"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Category */}
      <FilterSection title="Category">
        <div className="space-y-2">
          <button
            onClick={() => { onCategoryChange(null); setSelectedSub(null) }}
            className={`block text-xs tracking-wide w-full text-left transition-colors ${
              !selectedCategory ? 'text-brand-950 font-medium' : 'text-brand-500 hover:text-brand-800'
            }`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => { onCategoryChange(c); setSelectedSub(null) }}
              className={`block text-xs tracking-wide w-full text-left transition-colors ${
                selectedCategory === c ? 'text-brand-950 font-medium' : 'text-brand-500 hover:text-brand-800'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Sub-category (only when parent selected) */}
      {subCats.length > 0 && (
        <FilterSection title="Sub-category">
          <div className="space-y-2">
            {subCats.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSub(selectedSub === s ? null : s)}
                className={`block text-xs tracking-wide w-full text-left transition-colors ${
                  selectedSub === s ? 'text-brand-950 font-medium' : 'text-brand-500 hover:text-brand-800'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </FilterSection>
      )}

      {/* Price range */}
      <FilterSection title="Price">
        <div className="space-y-2">
          {PRICE_RANGES.map((r) => (
            <label key={r} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedPrice === r}
                onChange={() => setSelectedPrice(selectedPrice === r ? null : r)}
                className="w-3.5 h-3.5 accent-brand-800"
              />
              <span className={`text-xs tracking-wide ${selectedPrice === r ? 'text-brand-950' : 'text-brand-500 group-hover:text-brand-800'} transition-colors`}>
                {r}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Clear all */}
      <button
        onClick={() => { onCategoryChange(null); setSelectedPrice(null); setSelectedSub(null) }}
        className="mt-4 text-xs tracking-widest uppercase text-brand-400 hover:text-brand-700 transition-colors underline underline-offset-2"
      >
        Clear All Filters
      </button>
    </aside>
  )
}
