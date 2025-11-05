import { Link } from 'react-router-dom'
import { useAppStore } from '@store/appStore'

function ModuleSelector() {
  const { userProgress, difficulty } = useAppStore()

  const modules = [
    { id: 'signalFlow', name: 'Signal Flow Detective', icon: '🔌', path: '/modules/signal-flow', color: '#3b82f6' },
    { id: 'frequencySurgeon', name: 'Frequency Surgeon', icon: '📊', path: '/modules/frequency-surgeon', color: '#8b5cf6' },
    { id: 'compressionLab', name: 'Compression Lab', icon: '⚡', path: '/modules/compression-lab', color: '#ec4899' },
    { id: 'reverbTimeMachine', name: 'Reverb Time Machine', icon: '🌊', path: '/modules/reverb-time-machine', color: '#06b6d4' },
    { id: 'synthesisPatchBuilder', name: 'Synthesis Patch Builder', icon: '🎹', path: '/modules/synthesis-patch-builder', color: '#f59e0b' },
    { id: 'recordingSimulator', name: 'Recording Simulator', icon: '🎤', path: '/modules/recording-simulator', color: '#10b981' },
    { id: 'productionAnalysis', name: 'Production Analysis', icon: '🔍', path: '/modules/production-analysis', color: '#6366f1' },
    { id: 'examGenerator', name: 'Exam Generator', icon: '📝', path: '/modules/exam-generator', color: '#ef4444' },
  ]

  return (
    <div className="container">
      <h1>All Modules</h1>
      <p>Difficulty: <strong>{difficulty}</strong></p>
      <div className="modules-grid" style={{ marginTop: '2rem' }}>
        {modules.map(module => (
          <Link key={module.id} to={module.path} className="card" style={{ textDecoration: 'none' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{module.icon}</div>
            <h3>{module.name}</h3>
            <p>Progress: {userProgress.moduleProgress[module.id]?.progress || 0}%</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default ModuleSelector
