import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export function AuthCallbackPage() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function handleCallback() {
      if (!supabase) {
        if (active) setError('Supabase is not configured in this environment.')
        return
      }

      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''))
      const searchParams = new URLSearchParams(window.location.search)

      const accessToken = hashParams.get('access_token') || searchParams.get('access_token')
      const refreshToken = hashParams.get('refresh_token') || searchParams.get('refresh_token')
      const code = searchParams.get('code')

      if (accessToken && refreshToken) {
        let result = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        })

        // Retry once on transient network failure
        if (result.error && /failed to fetch/i.test(result.error.message)) {
          result = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          })
        }

        window.history.replaceState(null, '', window.location.pathname)

        if (!active) return
        if (result.error) {
          setError(result.error.message)
          return
        }
        navigate('/', { replace: true })
        return
      }

      if (code) {
        const { error: codeErr } = await supabase.auth.exchangeCodeForSession(code)
        window.history.replaceState(null, '', window.location.pathname)

        if (!active) return
        if (codeErr) {
          setError(codeErr.message)
          return
        }
        navigate('/', { replace: true })
        return
      }

      const { data, error: sessionErr } = await supabase.auth.getSession()
      if (!active) return
      if (data.session) {
        navigate('/', { replace: true })
        return
      }

      setError(sessionErr?.message || 'No authentication tokens were found in the callback URL.')
    }

    void handleCallback()
    return () => {
      active = false
    }
  }, [navigate])

  if (error) {
    return (
      <div className="max-w-md mx-auto py-12">
        <Card className="space-y-4">
          <h1 className="text-lg font-semibold">Sign-in failed</h1>
          <p role="alert" style={{ color: 'var(--danger)' }} className="text-sm">
            {error}
          </p>
          <div className="flex items-center gap-2">
            <Button onClick={() => navigate('/login', { replace: true })}>Back to Login</Button>
            <Button variant="secondary" onClick={() => navigate('/', { replace: true })}>
              Continue as Guest
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto py-12">
      <Card className="text-center space-y-2">
        <h1 className="text-lg font-semibold">Completing HackLab sign-in…</h1>
        <p style={{ color: 'var(--muted)' }} className="text-sm">
          Verifying your session and returning to your Living Tree.
        </p>
      </Card>
    </div>
  )
}
