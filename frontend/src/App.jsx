import React from 'react'
import { Routes, Route, Navigate, useParams } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Startups from './pages/Startups'
import SubmitStartup from './pages/SubmitStartup'
import StartupProfile from './pages/StartupProfile'
import ReviewStartup from './pages/ReviewStartup'
import MagicQuadrant from './pages/MagicQuadrant'
import Enterprise from './pages/Enterprise'
import MatchResults from './pages/MatchResults'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/startups" element={<Startups />} />
          <Route path="/startups/:id" element={<StartupProfile />} />
          <Route path="/submit" element={<SubmitStartup />} />
          <Route path="/review/:startupId" element={<ReviewStartup />} />
          <Route path="/quadrant" element={<MagicQuadrant />} />
          <Route path="/enterprise" element={<Enterprise />} />
          <Route path="/match-results" element={<MatchResults />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/discover" element={<Navigate to="/startups" replace />} />
          <Route path="/launch" element={<Navigate to="/submit" replace />} />
          <Route path="/startup/:id" element={<LegacyStartupRedirect />} />
          <Route path="/leaderboard" element={<Navigate to="/startups" replace />} />
        </Routes>
      </main>
      <footer className="py-8 text-center text-slate-500 dark:text-white/40 text-sm border-t border-slate-200 dark:border-white/5">
        &copy; {new Date().getFullYear()} EthAum.ai – AI SaaS Marketplace. Built for the future of enterprise.
      </footer>
    </div>
  )
}

function LegacyStartupRedirect() {
  const { id } = useParams()
  return <Navigate to={`/startups/${id}`} replace />
}

export default App
