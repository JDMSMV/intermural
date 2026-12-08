'use client'
import { useState } from 'react'
import Link from 'next/link'
import { PRODUCTS, CATEGORIES, getProductsByCategory } from '@/lib/products'
import Footer from '@/components/Footer'

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const filtered = getProductsByCategory(activeCategory)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-im-black pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-[1280px] mx-auto">
          <p className="text-im-gold text-[10px] uppercase tracking-[0.2em] mb-4 font-medium">Collections</p>
          <h1 className="text-5xl md:text-6xl font-light text-im-cream uppercase" style={{ letterSpacing: '0.06em' }}>
            All Products
          </h1>
          <p className="text-white/50 text-sm mt-4 max-w-md">
            Premium school spirit wear. Made to order. Fully customized — your colors, your crest, your school.
          </p>
        </div>
      </div>

      {/* Category filter */}
      <div className="border-b border-black/10 bg-white sticky top-0 z-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex gap-8 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] uppercase tracking-[0.18em] py-4 border-b-2 transition-colors duration-200 whitespace-nowrap flex-shrink-0 ${
                activeCategory === cat
                  ? 'border-im-gold text-im-black font-semibold'
                  : 'border-transparent text-[#888] hover:text-im-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product count */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-10 pb-4">
        <p className="text-[11px] text-[#999] uppercase tracking-widest">{filtered.length} items</p>
      </div>

      {/* Product grid */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7">
          {filtered.map(product => (
            <Link key={product.sku} href={`/products/${product.slug}`} className="group block">
              <div className="relative overflow-hidden bg-[#1a1a1a] aspect-[3/4] mb-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    const t = e.target as HTMLImageElement
                    t.src = `https://placehold.co/600x800/1a1a1a/c8a96e?text=${encodeURIComponent(product.shortName)}`
                  }}
                />
                {product.isBestseller && (
                  <div className="absolute top-3 left-3 bg-im-gold px-2 py-0.5">
                    <span className="text-im-black text-[9px] font-semibold tracking-[0.1em] uppercase">Bestseller</span>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-im-gold px-4 py-3 text-center">
                  <span className="text-im-black text-[10px] font-semibold tracking-[0.15em] uppercase">Customize →</span>
                </div>
              </div>
              <p className="text-[11px] tracking-[0.1em] uppercase text-im-black mb-1">{product.name}</p>
              <p className="text-[11px] text-[#888]">From ${product.price.toLocaleString()}</p>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
