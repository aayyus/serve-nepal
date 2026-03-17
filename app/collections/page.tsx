'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Header from '@/components/header'
import Footer from '@/components/footer'
import CartDrawer from '@/components/cart-drawer'
import ProductCard from '@/components/product-card'
import { Product } from '@/app/page'
import { Layers, ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
}

interface CategoryWithProducts extends Category {
  products: Product[]
}

export default function CollectionsPage() {
  const [categories, setCategories] = useState<CategoryWithProducts[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCategoriesWithProducts() {
      const supabase = createClient()
      
      // Fetch all categories
      const { data: categoriesData } = await supabase
        .from('categories')
        .select('*')
        .order('name')
      
      if (!categoriesData) {
        setLoading(false)
        return
      }

      // Fetch products for each category
      const categoriesWithProducts: CategoryWithProducts[] = await Promise.all(
        categoriesData.map(async (category) => {
          const { data: products } = await supabase
            .from('products')
            .select('*')
            .eq('category_id', category.id)
            .order('created_at', { ascending: false })
          
          return {
            ...category,
            products: products || []
          }
        })
      )

      setCategories(categoriesWithProducts)
      setLoading(false)
    }

    fetchCategoriesWithProducts()
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <CartDrawer />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Collections</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Shop by Collection</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Browse our curated collections of premium laptops, organized by use case to help you find the perfect machine for your needs.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-20">
            <Layers className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">No Collections Yet</h2>
            <p className="text-muted-foreground">Check back soon for our curated collections.</p>
          </div>
        ) : (
          <div className="space-y-16">
            {categories.map((category) => (
              <section key={category.id} id={category.slug}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold">{category.name}</h2>
                    {category.description && (
                      <p className="text-muted-foreground mt-1">{category.description}</p>
                    )}
                  </div>
                  {category.products.length > 0 && (
                    <Link 
                      href={`/collections/${category.slug}`}
                      className="text-primary hover:underline flex items-center gap-1"
                    >
                      View All <ChevronRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>

                {category.products.length === 0 ? (
                  <div className="bg-muted/30 rounded-lg p-8 text-center">
                    <p className="text-muted-foreground">No products in this collection yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {category.products.slice(0, 4).map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
