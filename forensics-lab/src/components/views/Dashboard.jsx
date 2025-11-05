import { Link } from 'react-router-dom'
import { useAppStore } from '@store/appStore'
import './Dashboard.css'

function Dashboard() {
  const { userProgress, difficulty, setDifficulty } = useAppStore()

  const modules = [
    { id: 'signalFlow', name: 'Signal Flow Detective', icon: '🔌', path: '/modules/signal-flow', description: 'Learn signal routing and troubleshooting', color: 'var(--color-signal-flow)' },
    { id: 'frequencySurgeon', name: 'Frequency Surgeon', icon: '📊', path: '/modules/frequency-surgeon', description: 'Master EQ and frequency analysis', color: 'var(--color-frequency)' },
    { id: 'compressionLab', name: 'Compression Lab', icon: '⚡', path: '/modules/compression-lab', description: 'Understand dynamics processing', color: 'var(--color-compression)' },
    { id: 'reverbTimeMachine', name: 'Reverb Time Machine', icon: '🌊', path: '/modules/reverb-time-machine', description: 'Explore spatial effects through time', color: 'var(--color-reverb)' },
    { id: 'synthesisPatchBuilder', name: 'Synthesis Patch Builder', icon: '🎹', path: '/modules/synthesis-patch-builder', description: 'Build sounds from scratch', color: 'var(--color-synthesis)' },
    { id: 'recordingSimulator', name: 'Recording Simulator', icon: '🎤', path: '/modules/recording-simulator', description: 'Practice mic placement techniques', color: 'var(--color-recording)' },
    { id: 'productionAnalysis', name: 'Production Analysis', icon: '🔍', path: '/modules/production-analysis', description: 'Deconstruct professional tracks', color: 'var(--color-analysis)' },
    { id: 'examGenerator', name: 'Exam Generator', icon: '📝', path: '/modules/exam-generator', description: 'Practice Component 4 questions', color: 'var(--color-exam)' },
  ]

  const completedCount = userProgress.completedModules.length
  const totalModules = modules.length
  const overallProgress = Math.round((completedCount / totalModules) * 100)

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-welcome">
          <h1>Welcome to Production Forensics Lab</h1>
          <p className="dashboard-subtitle">
            Interactive learning for A-Level Music Technology (Pearson Edexcel Component 4)
          </p>
        </div>

        <div className="difficulty-selector">
          <label htmlFor="difficulty">Difficulty Level:</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="difficulty-select"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </header>

      <div className="dashboard-progress">
        <div className="progress-card">
          <h3>Overall Progress</h3>
          <div className="progress-stats">
            <div className="progress-circle">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="var(--color-bg-tertiary)" strokeWidth="10" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="10"
                  strokeDasharray={`${overallProgress * 2.827} 282.7`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
                <text x="50" y="50" textAnchor="middle" dy=".3em" fontSize="24" fontWeight="bold" fill="var(--color-text-primary)">
                  {overallProgress}%
                </text>
              </svg>
            </div>
            <div className="progress-info">
              <div className="stat">
                <span className="stat-value">{completedCount}</span>
                <span className="stat-label">Modules Completed</span>
              </div>
              <div className="stat">
                <span className="stat-value">{Math.round(userProgress.totalTimeSpent / 60)}</span>
                <span className="stat-label">Hours Studied</span>
              </div>
              <div className="stat">
                <span className="stat-value">{userProgress.achievements.length}</span>
                <span className="stat-label">Achievements</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-modules">
        <h2>Modules</h2>
        <div className="modules-grid">
          {modules.map(module => {
            const progress = userProgress.moduleProgress[module.id]
            const isCompleted = progress?.completed

            return (
              <Link key={module.id} to={module.path} className="module-card">
                <div className="module-icon" style={{ backgroundColor: module.color }}>
                  {module.icon}
                </div>
                <div className="module-content">
                  <h3 className="module-title">
                    {module.name}
                    {isCompleted && <span className="module-badge">✓</span>}
                  </h3>
                  <p className="module-description">{module.description}</p>
                  {progress && progress.progress > 0 && (
                    <div className="module-progress-bar">
                      <div
                        className="module-progress-fill"
                        style={{ width: `${progress.progress}%`, backgroundColor: module.color }}
                      />
                    </div>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="dashboard-quick-actions">
        <h2>Quick Actions</h2>
        <div className="quick-actions-grid">
          <Link to="/progress" className="quick-action-card">
            <span className="quick-action-icon">📊</span>
            <span className="quick-action-text">View Progress</span>
          </Link>
          <Link to="/export" className="quick-action-card">
            <span className="quick-action-icon">📥</span>
            <span className="quick-action-text">Export to Obsidian</span>
          </Link>
          <Link to="/settings" className="quick-action-card">
            <span className="quick-action-icon">⚙️</span>
            <span className="quick-action-text">Settings</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
