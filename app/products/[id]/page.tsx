/**
 * Product Detail Page — /products/[id]
 * Server component: pre-renders param list and resolves the product,
 * then hands off to a client component for interactivity.
 */

import { notFound } from 'next/navigation'
import { products } from '@/data/products'
import ProductDetail from '@/components/ui/ProductDetail'

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id)
  if (!product) notFound()

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return <ProductDetail product={product} related={related} />
}
