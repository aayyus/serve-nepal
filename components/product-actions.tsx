'use client'

import { Button } from '@/components/ui/button'
import { useCart } from '@/context/cart-context'
import { Product } from '@/app/page'
import { ShoppingCart } from 'lucide-react'
import Link from 'next/link'

interface ProductActionsProps {
  product: Product
}

export default function ProductActions({ product }: ProductActionsProps) {
  const { addToCart } = useCart()

  return (
    <div className="flex gap-4">
      <Button size="lg" className="flex-1" asChild>
        <Link href="/checkout" onClick={() => addToCart(product)}>
          Buy Now
        </Link>
      </Button>
      <Button
        size="lg"
        variant="outline"
        className="flex-1"
        onClick={() => addToCart(product)}
      >
        <ShoppingCart className="w-4 h-4 mr-2" />
        Add to Cart
      </Button>
    </div>
  )
}
