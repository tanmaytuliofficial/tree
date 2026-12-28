import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { KeyRound, Lock, Mail, ShieldCheck, User } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export function LoginPage() {
  const navigate = useNavigate()
  const { user, displayName, loading, error, signInWithHackLabSso, signInWithEmail, signUpWithEmail, signOut, clearError } = useAuth()

  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user || (displayName && displayName !== 'Guest')) {
    return (
      <div className="max-w-md mx-auto py-8">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold">Signed in</h1>
            <Badge tone="accent">Active</Badge>
          </div>
          <p style={{ color: 'var(--muted)' }} className="text-sm">
            Signed in as <strong style={{ color: 'var(--text)' }}>{displayName}</strong>
            {user?.email ? ` (${user.email})` : ''}.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <Button onClick={() => navigate('/')}>Go to Tree World</Button>
            <Button variant="secondary" onClick={() => void signOut()}>
              Sign out
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) return
    setSubmitting(true)
    const ok =
      mode === 'login'
        ? await signInWithEmail(email, password)
        : await signUpWithEmail(email, password, name)
    setSubmitting(false)
    if (ok) {
      navigate('/')
    }
  }

  return (
    <div className="max-w-md mx-auto py-8 space-y-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Sign in to TREE</h1>
        <p style={{ color: 'var(--muted)' }} className="text-sm">
          Save your stars, XP, and progress across devices.
        </p>
      </div>

      <Card className="space-y-5">
        {/* HackLab SSO */}
        <div className="space-y-2">
          <Button
            className="w-full"
            disabled={loading}
            onClick={signInWithHackLabSso}
          >
            <ShieldCheck className="w-4 h-4" />
            Continue with HackLab SSO
          </Button>
          <p style={{ color: 'var(--muted)' }} className="text-xs text-center">
            Uses your existing HackLab account via /sso.
          </p>
        </div>

        <div className="relative flex items-center py-1">
          <div style={{ borderTop: '1px solid var(--border)' }} className="flex-1" />
          <span style={{ color: 'var(--muted)', backgroundColor: 'var(--surface)' }} className="px-3 text-xs">
            or email
          </span>
          <div style={{ borderTop: '1px solid var(--border)' }} className="flex-1" />
        </div>

        {/* Email / Password */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                clearError()
                setMode('login')
              }}
              style={{
                backgroundColor: mode === 'login' ? 'var(--surface-elevated)' : 'transparent',
                color: mode === 'login' ? 'var(--text)' : 'var(--muted)',
                border: `1px solid ${mode === 'login' ? 'var(--border)' : 'transparent'}`,
              }}
              className="rounded-[6px] px-3 py-1.5 font-medium cursor-pointer"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                clearError()
                setMode('signup')
              }}
              style={{
                backgroundColor: mode === 'signup' ? 'var(--surface-elevated)' : 'transparent',
                color: mode === 'signup' ? 'var(--text)' : 'var(--muted)',
                border: `1px solid ${mode === 'signup' ? 'var(--border)' : 'transparent'}`,
              }}
              className="rounded-[6px] px-3 py-1.5 font-medium cursor-pointer"
            >
              Create account
            </button>
          </div>

          {mode === 'signup' && (
            <label className="block space-y-1">
              <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
                Display name
              </span>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  style={{
                    backgroundColor: 'var(--bg)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                  }}
                  className="w-full rounded-[8px] pl-9 pr-3 py-2 text-sm"
                />
              </div>
            </label>
          )}

          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
              Email
            </span>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
                className="w-full rounded-[8px] pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
              Password
            </span>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
                className="w-full rounded-[8px] pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </label>

          {error && (
            <div
              role="alert"
              style={{
                border: '1px solid var(--danger)',
                color: 'var(--danger)',
              }}
              className="rounded-[8px] px-3 py-2 text-xs"
            >
              {error}
            </div>
          )}

          <Button type="submit" variant="secondary" className="w-full" disabled={submitting}>
            <KeyRound className="w-4 h-4" />
            {submitting
              ? 'Working...'
              : mode === 'login'
                ? 'Sign in with Email'
                : 'Create Account'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
