import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from 'react-query'
import { Toaster } from 'react-hot-toast'
import { Home, Grid, Play, Settings, User } from 'lucide-react'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { Feed } from './components/Feed'
import { SkillsPanel } from './components/SkillsPanel'
import { ProfileModal } from './components/ProfileModal'
import { useHubStore } from './store/hubStore'
import './styles/App.css'

const queryClient = new QueryClient()

export function App() {
  const { user } = useHubStore()
  const [showProfile, setShowProfile] = React.useState(false)
  const [showSkills, setShowSkills] = React.useState(false)

  return (
    <QueryClientProvider client={queryClient}>
      <div className="app">
        <Sidebar />
        <div className="main-content">
          <Header
            user={user}
            onProfileClick={() => setShowProfile(true)}
            onSkillsClick={() => setShowSkills(true)}
          />
          <main className="feed-container">
            <Routes>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="/home" element={<Feed />} />
              <Route path="/grid" element={<Grid />} />
              <Route path="/play" element={<Play />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
        <Toaster position="bottom-center" />
        {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
        {showSkills && <SkillsPanel onClose={() => setShowSkills(false)} />}
      </div>
    </QueryClientProvider>
  )
}