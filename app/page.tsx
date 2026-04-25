import HeroSection from '@/components/ui/HeroSection'
import FeaturedCategories from '@/components/ui/FeaturedCategories'
import TrendingProducts from '@/components/ui/TrendingProducts'
import BrandBanner from '@/components/ui/BrandBanner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <TrendingProducts />
      <BrandBanner />
      <section className="py-12 border-t border-brand-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: '✦', title: 'Free Shipping', sub: 'On orders over $150' },
            { icon: '◇', title: 'Easy Returns', sub: '30-day return window' },
            { icon: '○', title: 'Crafted to Last', sub: 'Premium natural fibres' },
            { icon: '□', title: 'In-Store Pickup', sub: '4 flagship locations' },
          ].map((item) => (
            <div key={item.title} className="space-y-2">
              <span className="text-xl block" style={{ color: '#c8a040' }}>{item.icon}</span>
              <h4 className="text-xs tracking-widest uppercase font-medium" style={{ color: '#3d3530' }}>{item.title}</h4>
              <p className="text-xs tracking-wide" style={{ color: '#9c8e7a' }}>{item.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
