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

CREATE TABLE IF NOT EXISTS admin_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT UNIQUE NOT NULL,
  setting_value TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by everyone" ON products
  FOR SELECT USING (true);

CREATE POLICY "Products are insertable" ON products
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Products are updatable" ON products
  FOR UPDATE USING (true);

CREATE POLICY "Products are deletable" ON products
  FOR DELETE USING (true);

CREATE POLICY "Admin settings are readable" ON admin_settings
  FOR SELECT USING (true);

CREATE POLICY "Admin settings are insertable" ON admin_settings
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admin settings are updatable" ON admin_settings
  FOR UPDATE USING (true);
