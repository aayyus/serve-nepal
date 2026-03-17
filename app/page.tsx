'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Header from '@/components/header'
import Hero from '@/components/hero'
import ProductGrid from '@/components/product-grid'
import Footer from '@/components/footer'
import CartDrawer from '@/components/cart-drawer'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  specs: Record<string, string>
  featured: boolean
  created_at: string
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initDB = async () => {
      try {
        await fetch('/api/setup').catch(() => null)
      } catch (error) {
        console.log('DB init attempted')
      }
    }
    initDB()
  }, [])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('featured', { ascending: false })
          .order('created_at', { ascending: false })

        if (error) {
          console.error('Error fetching products:', error)
          return
        }

        setProducts(data || [])
      } catch (error) {
        console.error('Error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <ProductGrid products={products} loading={loading} />
      <Footer />
      <CartDrawer />
    </div>
  )
}
