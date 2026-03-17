import { createClient } from '@/lib/supabase/server'

export async function POST() {
  try {
    const supabase = await createClient()

    const sampleProducts = [
      {
        name: 'ProBook X1',
        description: 'Ultra-thin professional laptop with stunning 4K display',
        price: 1299.99,
        image_url: '/images/laptop-1.jpg',
        specs: {
          processor: 'Intel Core i7',
          ram: '16GB',
          storage: '512GB SSD',
          display: '14" 4K',
        },
        featured: true,
      },
      {
        name: 'GameForce 15',
        description: 'High-performance gaming laptop with RTX graphics',
        price: 1899.99,
        image_url: '/images/laptop-2.jpg',
        specs: {
          processor: 'AMD Ryzen 9',
          ram: '32GB',
          storage: '1TB SSD',
          display: '15.6" 165Hz',
        },
        featured: true,
      },
      {
        name: 'AirLight Pro',
        description: 'Featherweight laptop for ultimate portability',
        price: 999.99,
        image_url: '/images/laptop-3.jpg',
        specs: {
          processor: 'Intel Core i5',
          ram: '8GB',
          storage: '256GB SSD',
          display: '13.3" FHD',
        },
        featured: false,
      },
      {
        name: 'StudioBook Creator',
        description: 'Professional workstation for creative professionals',
        price: 2499.99,
        image_url: '/images/laptop-4.jpg',
        specs: {
          processor: 'Intel Core i9',
          ram: '64GB',
          storage: '2TB SSD',
          display: '16" OLED',
        },
        featured: true,
      },
    ]

    // Check if products already exist
    const { data: existing } = await supabase
      .from('products')
      .select('id')
      .limit(1)

    if (existing && existing.length > 0) {
      return Response.json({
        success: true,
        message: 'Products already exist',
        skipped: true,
      })
    }

    // Insert sample products
    const { data, error } = await supabase
      .from('products')
      .insert(sampleProducts)
      .select()

    if (error) throw error

    return Response.json({
      success: true,
      message: 'Sample products added',
      count: data?.length || 0,
    })
  } catch (error) {
    console.error('Seed error:', error)
    return Response.json(
      { error: 'Failed to seed products', details: String(error) },
      { status: 500 }
    )
  }
}
