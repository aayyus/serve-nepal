import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('admin_settings')
      .select('id')
      .eq('setting_key', 'admin_password')
      .single()

    if (error && error.code === 'PGRST116') {
      // No rows found
      return Response.json({ exists: false })
    }

    if (error) throw error

    return Response.json({ exists: !!data })
  } catch (error) {
    console.error('Check password error:', error)
    return Response.json({ exists: false })
  }
}
