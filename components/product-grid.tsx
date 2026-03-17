'use client'

import { Product } from '@/app/page'
import ProductCard from '@/components/product-card'
import { Spinner } from '@/components/ui/spinner'

interface ProductGridProps {
  products: Product[]
  loading: boolean
}

export default function ProductGrid({ products, loading }: ProductGridProps) {
  return (
    <section id="products" className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h2>
        <p className="text-muted-foreground text-lg">
          Handpicked selection of premium laptops
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center min-h-96">
          <Spinner className="h-12 w-12" />
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">No products available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
