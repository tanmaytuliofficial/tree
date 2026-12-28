import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeContext'
import { AuthProvider } from '@/context/AuthContext'
import { ProgressProvider } from '@/store/progressStore'
import { AppShell } from '@/components/layout/AppShell'
import { WorldPage } from '@/pages/WorldPage'
import { LessonPage } from '@/pages/LessonPage'
import { LoginPage } from '@/pages/LoginPage'
import { AuthCallbackPage } from '@/pages/AuthCallbackPage'
import { ArenaPage } from '@/pages/ArenaPage'
import { ProfilePage } from '@/pages/ProfilePage'

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProgressProvider>
          <BrowserRouter>
            <AppShell>
              <Routes>
                <Route path="/" element={<WorldPage />} />
                <Route path="/level" element={<LessonPage />} />
                <Route path="/level/:nodeId" element={<LessonPage />} />
                <Route path="/lesson" element={<LessonPage />} />
                <Route path="/arena" element={<ArenaPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/auth/callback" element={<AuthCallbackPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AppShell>
          </BrowserRouter>
        </ProgressProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
