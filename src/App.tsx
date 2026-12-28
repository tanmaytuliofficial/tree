import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeContext'
import { AppShell } from '@/components/layout/AppShell'
import { DashboardPage } from '@/pages/DashboardPage'
import { TrackPage } from '@/pages/TrackPage'
import { LessonPage } from '@/pages/LessonPage'
import { ArenaPage, ProfilePage, LoginPage } from '@/pages/PlaceholderPages'

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/track" element={<TrackPage />} />
            <Route path="/lesson" element={<LessonPage />} />
            <Route path="/arena" element={<ArenaPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
