import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import WelcomePage from './components/WelcomePage'
import Dashboard from './components/Dashboard'
import SkillModule from './components/SkillModule'
import Community from './components/Community'
import VoiceAssistant from './components/VoiceAssistant'
import { VoiceProvider } from './context/VoiceContext'
import { GameProvider } from './context/GameContext'

function App() {
  return (
    <VoiceProvider>
      <GameProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/" element={<WelcomePage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/skill/:skillId" element={<SkillModule />} />
              <Route path="/community" element={<Community />} />
            </Routes>
            <VoiceAssistant />
          </div>
        </Router>
      </GameProvider>
    </VoiceProvider>
  )
}

export default App
