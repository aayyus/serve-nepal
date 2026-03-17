import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden px-6 bg-gradient-to-br from-primary/5 via-background to-primary/10">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
          Premium Laptops for Every Need
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          Discover cutting-edge technology and exceptional performance. Find the perfect laptop that matches your lifestyle.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" asChild>
            <Link href="#products">Shop Now</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
