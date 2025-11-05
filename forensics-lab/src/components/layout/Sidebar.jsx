import { Link, useLocation } from 'react-router-dom'
import { useAppStore } from '@store/appStore'
import './Sidebar.css'

function Sidebar() {
  const location = useLocation()
  const { sidebarCollapsed, toggleSidebar, userProgress } = useAppStore()

  const modules = [
    { id: 'signalFlow', name: 'Signal Flow Detective', icon: '🔌', path: '/modules/signal-flow', color: 'var(--color-signal-flow)' },
    { id: 'frequencySurgeon', name: 'Frequency Surgeon', icon: '📊', path: '/modules/frequency-surgeon', color: 'var(--color-frequency)' },
    { id: 'compressionLab', name: 'Compression Lab', icon: '⚡', path: '/modules/compression-lab', color: 'var(--color-compression)' },
    { id: 'reverbTimeMachine', name: 'Reverb Time Machine', icon: '🌊', path: '/modules/reverb-time-machine', color: 'var(--color-reverb)' },
    { id: 'synthesisPatchBuilder', name: 'Synthesis Patch Builder', icon: '🎹', path: '/modules/synthesis-patch-builder', color: 'var(--color-synthesis)' },
    { id: 'recordingSimulator', name: 'Recording Simulator', icon: '🎤', path: '/modules/recording-simulator', color: 'var(--color-recording)' },
    { id: 'productionAnalysis', name: 'Production Analysis', icon: '🔍', path: '/modules/production-analysis', color: 'var(--color-analysis)' },
    { id: 'examGenerator', name: 'Exam Generator', icon: '📝', path: '/modules/exam-generator', color: 'var(--color-exam)' },
  ]

  return (
    <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <button className="sidebar-toggle" onClick={toggleSidebar} aria-label="Toggle sidebar">
        {sidebarCollapsed ? '→' : '←'}
      </button>

      <nav className="sidebar-nav">
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">{sidebarCollapsed ? '📚' : 'Modules'}</h3>
          <ul className="sidebar-list">
            {modules.map(module => {
              const progress = userProgress.moduleProgress[module.id]
              const isActive = location.pathname === module.path
              const isCompleted = progress?.completed

              return (
                <li key={module.id}>
                  <Link
                    to={module.path}
                    className={`sidebar-link ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                    title={module.name}
                  >
                    <span className="sidebar-icon" style={{ color: module.color }}>{module.icon}</span>
                    {!sidebarCollapsed && (
                      <>
                        <span className="sidebar-link-text">{module.name}</span>
                        {isCompleted && <span className="sidebar-badge">✓</span>}
                        {progress && progress.progress > 0 && !isCompleted && (
                          <span className="sidebar-progress">{progress.progress}%</span>
                        )}
                      </>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>
    </aside>
  )
}

export default Sidebar
