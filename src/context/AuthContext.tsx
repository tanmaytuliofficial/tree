import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

interface AuthContextValue {
  user: User | null
  displayName: string
  loading: boolean
  error: string | null
  signInWithHackLabSso: () => void
  signInWithEmail: (email: string, password: string) => Promise<boolean>
  signUpWithEmail: (email: string, password: string, name: string) => Promise<boolean>
  signOut: () => Promise<void>
  clearError: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)
const LOCAL_USER_KEY = 'hacklab_tree_v2_local_user'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [localName, setLocalName] = useState<string>(() => {
    try {
      return localStorage.getItem(LOCAL_USER_KEY) || ''
    } catch {
      return ''
    }
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function initAuth() {
      // 1. Handle HackLab SSO hash callback (#access_token=...&refresh_token=...)
      const rawHash = window.location.hash.replace(/^#/, '')
      if (rawHash) {
        const params = new URLSearchParams(rawHash)
        const accessToken = params.get('access_token')
        const refreshToken = params.get('refresh_token')

        if (accessToken && refreshToken) {
          // Immediately remove tokens from URL per Section 7
          window.history.replaceState(
            {},
            document.title,
            window.location.pathname + window.location.search
          )

          if (supabase) {
            const { data, error: sessionErr } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            })
            if (active) {
              if (sessionErr) setError(sessionErr.message)
              setUser(data.user ?? null)
              setLoading(false)
            }
            return
          }
        }
      }

      // 2. Restore existing Supabase session
      if (supabase) {
        const { data } = await supabase.auth.getSession()
        if (active) {
          setUser(data.session?.user ?? null)
          setLoading(false)
        }
      } else if (active) {
        setLoading(false)
      }
    }

    void initAuth()

    if (!supabase) return () => { active = false }

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const signInWithHackLabSso = useCallback(() => {
    setError(null)
    const authUrl = import.meta.env.VITE_HACKLAB_AUTH_URL as string | undefined
    if (authUrl) {
      const clean = authUrl.replace(/\/+$/, '')
      const ssoEndpoint = clean.endsWith('/sso') ? clean : `${clean}/sso`
      const redirect = encodeURIComponent(window.location.origin)
      window.location.href = `${ssoEndpoint}?app=TREE&redirect=${redirect}`
      return
    }
    setError('VITE_HACKLAB_AUTH_URL is not configured in this environment.')
  }, [])

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    setError(null)
    if (!supabase) {
      // Local fallback when Supabase env vars are not configured
      const name = email.trim().split('@')[0] || 'Builder'
      setLocalName(name)
      try {
        localStorage.setItem(LOCAL_USER_KEY, name)
      } catch {
        // ignore
      }
      return true
    }

    const { error: err } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (err) {
      setError(err.message)
      return false
    }
    return true
  }, [])

  const signUpWithEmail = useCallback(async (email: string, password: string, name: string) => {
    setError(null)
    if (!supabase) {
      const cleanName = name.trim() || email.trim().split('@')[0] || 'Builder'
      setLocalName(cleanName)
      try {
        localStorage.setItem(LOCAL_USER_KEY, cleanName)
      } catch {
        // ignore
      }
      return true
    }

    const { error: err } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: name.trim() || 'Builder' } },
    })
    if (err) {
      setError(err.message)
      return false
    }
    return true
  }, [])

  const signOut = useCallback(async () => {
    setError(null)
    setLocalName('')
    try {
      localStorage.removeItem(LOCAL_USER_KEY)
    } catch {
      // ignore
    }
    if (supabase) {
      await supabase.auth.signOut()
    }
    setUser(null)
  }, [])

  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email?.split('@')[0] ||
    localName ||
    'Guest'

  return (
    <AuthContext.Provider
      value={{
        user,
        displayName,
        loading,
        error,
        signInWithHackLabSso,
        signInWithEmail,
        signUpWithEmail,
        signOut,
        clearError: () => setError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
