import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useAppStore } from '@store/appStore'

// Layout Components
import Header from '@components/layout/Header'
import Sidebar from '@components/layout/Sidebar'
import Footer from '@components/layout/Footer'

// Views
import Dashboard from '@components/views/Dashboard'
import ModuleSelector from '@components/views/ModuleSelector'

// Module Components
import SignalFlowDetective from '@modules/SignalFlowDetective'
import FrequencySurgeon from '@modules/FrequencySurgeon'
import CompressionLab from '@modules/CompressionLab'
import ReverbTimeMachine from '@modules/ReverbTimeMachine'
import SynthesisPatchBuilder from '@modules/SynthesisPatchBuilder'
import RecordingSimulator from '@modules/RecordingSimulator'
import ProductionAnalysis from '@modules/ProductionAnalysis'
import ExamQuestionGenerator from '@modules/ExamQuestionGenerator'

// Additional Views
import Settings from '@components/views/Settings'
import Progress from '@components/views/Progress'
import ExportHub from '@components/views/ExportHub'

function App() {
  const { theme, loadProgress, audioContextReady, initializeAudioContext } = useAppStore()

  useEffect(() => {
    // Load user progress from localStorage on mount
    loadProgress()

    // Apply theme
    document.documentElement.setAttribute('data-theme', theme)
  }, [loadProgress, theme])

  const handleUserInteraction = () => {
    if (!audioContextReady) {
      initializeAudioContext()
      // Remove listener after first interaction
      document.removeEventListener('click', handleUserInteraction)
      document.removeEventListener('keydown', handleUserInteraction)
    }
  }

  useEffect(() => {
    // Web Audio requires user interaction before starting
    document.addEventListener('click', handleUserInteraction)
    document.addEventListener('keydown', handleUserInteraction)

    return () => {
      document.removeEventListener('click', handleUserInteraction)
      document.removeEventListener('keydown', handleUserInteraction)
    }
  }, [audioContextReady])

  return (
    <Router>
      <div className="app-container">
        <Header />
        <div className="app-layout">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/modules" element={<ModuleSelector />} />

              {/* Module Routes */}
              <Route path="/modules/signal-flow" element={<SignalFlowDetective />} />
              <Route path="/modules/frequency-surgeon" element={<FrequencySurgeon />} />
              <Route path="/modules/compression-lab" element={<CompressionLab />} />
              <Route path="/modules/reverb-time-machine" element={<ReverbTimeMachine />} />
              <Route path="/modules/synthesis-patch-builder" element={<SynthesisPatchBuilder />} />
              <Route path="/modules/recording-simulator" element={<RecordingSimulator />} />
              <Route path="/modules/production-analysis" element={<ProductionAnalysis />} />
              <Route path="/modules/exam-generator" element={<ExamQuestionGenerator />} />

              {/* Utility Routes */}
              <Route path="/progress" element={<Progress />} />
              <Route path="/export" element={<ExportHub />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App
