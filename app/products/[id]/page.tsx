import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import Header from '@/components/header'
import Footer from '@/components/footer'
import CartDrawer from '@/components/cart-drawer'
import ProductActions from '@/components/product-actions'
import { ArrowLeft, Cpu, HardDrive, Monitor, Battery, Weight, MemoryStick } from 'lucide-react'

interface PageProps {
  params: Promise<{ id: string }>
}

const specIcons: Record<string, React.ReactNode> = {
  processor: <Cpu className="w-4 h-4" />,
  ram: <MemoryStick className="w-4 h-4" />,
  storage: <HardDrive className="w-4 h-4" />,
  display: <Monitor className="w-4 h-4" />,
  battery: <Battery className="w-4 h-4" />,
  weight: <Weight className="w-4 h-4" />,
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: product } = await supabase
    .from('products')
    .select('name, description')
    .eq('id', id)
    .single()

  if (!product) return { title: 'Product Not Found' }

  return {
    title: `${product.name} - Serve Nepal`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: product, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !product) notFound()

  const { data: related } = await supabase
    .from('products')
    .select('*')
    .neq('id', id)
    .limit(3)
    .order('featured', { ascending: false })

  const specs = product.specs as Record<string, string>

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <Link
          href="/#products"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Image */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted border border-border">
            {product.featured && (
              <Badge className="absolute top-4 left-4 z-10">
                Featured
              </Badge>
            )}
            {product.image_url ? (
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                No image available
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{product.name}</h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {product.description || 'Premium laptop crafted for performance and style.'}
              </p>
            </div>

            <div className="text-5xl font-bold text-primary">
              ${Number(product.price).toFixed(2)}
            </div>

            {/* Specs */}
            {Object.keys(specs || {}).length > 0 && (
              <div className="border border-border rounded-xl divide-y divide-border overflow-hidden">
                {Object.entries(specs).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center gap-3 px-5 py-3 bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <span className="text-primary shrink-0">
                      {specIcons[key] ?? <Cpu className="w-4 h-4" />}
                    </span>
                    <span className="text-muted-foreground capitalize w-24 shrink-0 text-sm">{key}</span>
                    <span className="font-medium text-sm">{value}</span>
                  </div>
                ))}
              </div>
            )}

            <ProductActions product={product} />
          </div>
        </div>

        {/* Related Products */}
        {related && related.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-8">You might also like</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.id}`}
                  className="group flex gap-4 items-center p-4 rounded-xl border border-border bg-card hover:shadow-md transition-all"
                >
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted shrink-0">
                    {rel.image_url ? (
                      <Image src={rel.image_url} alt={rel.name} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full bg-muted" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold group-hover:text-primary transition-colors truncate">
                      {rel.name}
                    </p>
                    <p className="text-primary font-bold">${Number(rel.price).toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <CartDrawer />
    </div>
  )
}
