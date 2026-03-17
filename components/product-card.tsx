'use client'

import { Product } from '@/app/page'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/cart-context'
import { ShoppingCart } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
  }

  return (
    <Link href={`/products/${product.id}`} className="block group">
      <Card className="overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 h-full">
        <div className="relative aspect-[4/3] bg-muted overflow-hidden">
          {product.featured && (
            <Badge className="absolute top-3 left-3 z-10">Featured</Badge>
          )}
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No image
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
            {product.description || 'Premium laptop crafted for performance.'}
          </p>

          {Object.keys(product.specs || {}).length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {Object.entries(product.specs).slice(0, 2).map(([key, value]) => (
                <span key={key} className="text-xs bg-muted px-2 py-1 rounded">
                  {value}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-primary">
              ${Number(product.price).toFixed(2)}
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={handleAddToCart}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  )
}
