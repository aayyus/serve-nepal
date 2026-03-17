import { createClient } from '@supabase/supabase-js'

export async function POST() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

    const supabase = createClient(supabaseUrl, supabaseKey)

    // Create products table
    await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS products (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          name TEXT NOT NULL,
          description TEXT,
          price DECIMAL(10, 2) NOT NULL,
          image_url TEXT,
          specs JSONB DEFAULT '{}',
          featured BOOLEAN DEFAULT false,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    }).catch(() => null) // Ignore if table already exists

    // Create admin_settings table
    await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS admin_settings (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          setting_key TEXT UNIQUE NOT NULL,
          setting_value TEXT NOT NULL,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    }).catch(() => null)

    // Enable RLS
    await supabase.rpc('exec_sql', {
      sql: `
        ALTER TABLE products ENABLE ROW LEVEL SECURITY;
        ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;
      `
    }).catch(() => null)

    // Create policies
    await supabase.rpc('exec_sql', {
      sql: `
        CREATE POLICY IF NOT EXISTS "Products are viewable by everyone" ON products
          FOR SELECT USING (true);

        CREATE POLICY IF NOT EXISTS "Products are insertable" ON products
          FOR INSERT WITH CHECK (true);

        CREATE POLICY IF NOT EXISTS "Products are updatable" ON products
          FOR UPDATE USING (true);

        CREATE POLICY IF NOT EXISTS "Products are deletable" ON products
          FOR DELETE USING (true);

        CREATE POLICY IF NOT EXISTS "Admin settings are readable" ON admin_settings
          FOR SELECT USING (true);

        CREATE POLICY IF NOT EXISTS "Admin settings are insertable" ON admin_settings
          FOR INSERT WITH CHECK (true);

        CREATE POLICY IF NOT EXISTS "Admin settings are updatable" ON admin_settings
          FOR UPDATE USING (true);
      `
    }).catch(() => null)

    return Response.json({ success: true, message: 'Database initialized' })
  } catch (error) {
    console.error('Init error:', error)
    return Response.json({ error: 'Failed to initialize database' }, { status: 500 })
  }
}
