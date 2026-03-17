import { createClient } from '@/lib/supabase/server'
import crypto from 'crypto'

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex')
}

export async function POST(request: Request) {
  try {
    const { password } = await request.json()

    if (!password || password.length < 4) {
      return Response.json(
        { error: 'Password must be at least 4 characters' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const hashedPassword = hashPassword(password)

    // Check if password already exists
    const { data: existing } = await supabase
      .from('admin_settings')
      .select('id')
      .eq('setting_key', 'admin_password')
      .single()

    if (existing) {
      return Response.json(
        { error: 'Password already set. Please log in instead.' },
        { status: 400 }
      )
    }

    // Insert new password
    const { error } = await supabase
      .from('admin_settings')
      .insert([
        {
          setting_key: 'admin_password',
          setting_value: hashedPassword,
        },
      ])

    if (error) throw error

    return Response.json({ success: true, message: 'Password set successfully' })
  } catch (error) {
    console.error('Setup password error:', error)
    return Response.json(
      { error: 'Failed to set password' },
      { status: 500 }
    )
  }
}
