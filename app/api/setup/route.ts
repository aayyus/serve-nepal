import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()
    
    // Try to create products table
    const { error: productsError } = await supabase.rpc('exec', {
      sql: `CREATE TABLE IF NOT EXISTS products (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name TEXT NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        image_url TEXT,
        specs JSONB DEFAULT '{}',
        featured BOOLEAN DEFAULT false,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );`
    }).catch(e => ({ error: e }))

    // Try to create admin_settings table
    const { error: adminError } = await supabase.rpc('exec', {
      sql: `CREATE TABLE IF NOT EXISTS admin_settings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        setting_key TEXT UNIQUE NOT NULL,
        setting_value TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );`
    }).catch(e => ({ error: e }))

    return Response.json({
      success: true,
      message: 'Database setup attempted',
      productsError,
      adminError
    })
  } catch (error) {
    return Response.json({ error: String(error) }, { status: 500 })
  }
}
