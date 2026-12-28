import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import { GitBranch, Code2, Trophy, User, Sun, Moon, Flame, Volume2, VolumeX } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import { useAuth } from '@/context/AuthContext'
import { useProgress } from '@/store/progressStore'
import { WEB_FOUNDATIONS_NODES } from '@/data/treeData'

export function AppShell({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme()
  const { displayName } = useAuth()
  const { progress, rank, currentNodeId, toggleMute } = useProgress()

  const currentNode = WEB_FOUNDATIONS_NODES.find((n) => n.id === currentNodeId)
  const navItems = [
    { to: '/', label: 'Tree World', icon: GitBranch },
    { to: `/level/${currentNodeId}`, label: `Level ${currentNode?.code ?? '01'}`, icon: Code2 },
    { to: '/arena', label: 'Arena', icon: Trophy },
    { to: '/profile', label: 'Profile', icon: User },
  ]

  return (
    <div style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }} className="min-h-screen flex flex-col">
      <header
        style={{
          backgroundColor: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
        }}
        className="sticky top-0 z-30"
      >
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight text-base">
              <span
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-fg)',
                }}
                className="w-6 h-6 rounded-[6px] flex items-center justify-center text-xs font-bold"
              >
                T
              </span>
              <span>TREE</span>
              <span style={{ color: 'var(--muted)' }} className="hidden sm:inline text-xs font-normal">
                by HackLab
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-1 ml-2">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    style={({ isActive }) => ({
                      backgroundColor: isActive ? 'var(--surface-elevated)' : 'transparent',
                      color: isActive ? 'var(--text)' : 'var(--muted)',
                      border: isActive ? '1px solid var(--border)' : '1px solid transparent',
                    })}
                    className="inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-sm font-medium transition-colors duration-150"
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </NavLink>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border)',
                color: 'var(--muted)',
              }}
              className="hidden sm:inline-flex items-center gap-3 rounded-[8px] px-3 py-1 text-xs font-mono"
            >
              <span>Rank: {rank}</span>
              <span>{progress.xp} XP</span>
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} /> {progress.streakDays}d
              </span>
            </div>

            <button
              onClick={toggleMute}
              aria-label={progress.muted ? 'Unmute sound effects' : 'Mute sound effects'}
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border)',
                color: progress.muted ? 'var(--muted)' : 'var(--text)',
              }}
              className="w-8 h-8 rounded-[8px] flex items-center justify-center cursor-pointer"
            >
              {progress.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
              }}
              className="w-8 h-8 rounded-[8px] flex items-center justify-center cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              to="/login"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
              }}
              className="rounded-[8px] px-3 py-1.5 text-xs font-medium hover:opacity-90"
            >
              {displayName !== 'Guest' ? displayName : 'Sign in'}
            </Link>
          </div>
        </div>

        {/* Mobile Navigation (360px friendly) */}
        <nav
          aria-label="Mobile"
          style={{ borderTop: '1px solid var(--border)' }}
          className="md:hidden flex items-center justify-around px-2 py-1.5"
        >
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--muted)',
                })}
                className="flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] font-medium"
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-6">{children}</main>
    </div>
  )
}
