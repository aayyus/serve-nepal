'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Alert } from '@/components/ui/alert'
import { Spinner } from '@/components/ui/spinner'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { ArrowLeft, Lock, KeyRound } from 'lucide-react'

interface AdminAuthProps {
  onAuthenticate: () => void
}

export default function AdminAuth({ onAuthenticate }: AdminAuthProps) {
  const [password, setPassword] = useState('')
  const [setPassword_value, setSetPassword] = useState('')
  const [mode, setMode] = useState<'login' | 'setup'>('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/setup-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: setPassword_value })
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Failed to set password')
        return
      }

      setMode('login')
      setSetPassword('')
    } catch (err) {
      setError('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/verify-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Invalid password')
        return
      }

      localStorage.setItem('adminAuth', 'true')
      onAuthenticate()
    } catch (err) {
      setError('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const checkPassword = async () => {
      try {
        const response = await fetch('/api/admin/check-password')
        const data = await response.json()
        
        if (!data.exists) {
          setMode('setup')
        }
      } catch (err) {
        console.error(err)
      }
    }
    checkPassword()
  }, [])

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center px-4">
      <div className="absolute top-6 left-6">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Store
        </Link>
      </div>

      <Card className="w-full max-w-md">
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              {mode === 'setup' ? (
                <KeyRound className="w-8 h-8 text-primary" />
              ) : (
                <Lock className="w-8 h-8 text-primary" />
              )}
            </div>
          </div>

          <h1 className="text-2xl font-bold text-center mb-2">
            {mode === 'setup' ? 'Setup Admin Access' : 'Admin Login'}
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            {mode === 'setup' 
              ? 'Create a password to secure your admin panel' 
              : 'Enter your password to access the dashboard'}
          </p>

          {error && (
            <Alert variant="destructive" className="mb-6">
              {error}
            </Alert>
          )}

          {mode === 'setup' ? (
            <form onSubmit={handleSetPassword} className="space-y-4">
              <div>
                <Label htmlFor="setup-password">Create Password</Label>
                <Input
                  id="setup-password"
                  type="password"
                  placeholder="Enter a secure password"
                  value={setPassword_value}
                  onChange={(e) => setSetPassword(e.target.value)}
                  disabled={loading}
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Choose a strong password you will remember
                </p>
              </div>

              <Button
                type="submit"
                disabled={loading || !setPassword_value}
                className="w-full"
                size="lg"
              >
                {loading ? (
                  <>
                    <Spinner className="h-4 w-4 mr-2" />
                    Setting up...
                  </>
                ) : (
                  'Set Password'
                )}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="mt-1"
                />
              </div>

              <Button
                type="submit"
                disabled={loading || !password}
                className="w-full"
                size="lg"
              >
                {loading ? (
                  <>
                    <Spinner className="h-4 w-4 mr-2" />
                    Verifying...
                  </>
                ) : (
                  'Login'
                )}
              </Button>
            </form>
          )}
        </div>
      </Card>
    </div>
  )
}
