/**
 * ProductCardSkeleton
 * Shown while products are "loading" (or as initial render placeholder)
 */
export default function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Image placeholder */}
      <div className="aspect-[3/4] skeleton rounded-none" />

      {/* Text placeholders */}
      <div className="mt-3 space-y-2">
        <div className="h-4 skeleton w-3/4" />
        <div className="h-3 skeleton w-1/3" />
        <div className="h-3 skeleton w-1/4 mt-1" />
      </div>
    </div>
  )
}
