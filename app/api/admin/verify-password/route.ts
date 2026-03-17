import { createClient } from '@/lib/supabase/server'
import crypto from 'crypto'

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex')
}

export async function POST(request: Request) {
  try {
    const { password } = await request.json()

    if (!password) {
      return Response.json(
        { error: 'Password is required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const hashedPassword = hashPassword(password)

    const { data, error } = await supabase
      .from('admin_settings')
      .select('setting_value')
      .eq('setting_key', 'admin_password')
      .eq('setting_value', hashedPassword)
      .single()

    if (error || !data) {
      return Response.json(
        { error: 'Invalid password' },
        { status: 401 }
      )
    }

    return Response.json({
      success: true,
      message: 'Password verified successfully',
    })
  } catch (error) {
    console.error('Verify password error:', error)
    return Response.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}
