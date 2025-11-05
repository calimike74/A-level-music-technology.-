import { Link } from 'react-router-dom'
import { useAppStore } from '@store/appStore'
import './Header.css'

/**
 * Header Component
 * Main navigation header with theme toggle and user controls
 */
function Header() {
  const { theme, toggleTheme, audioContextReady, initializeAudioContext } = useAppStore()

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo and Title */}
        <div className="header-brand">
          <Link to="/" className="header-logo">
            <span className="header-logo-icon">🎚️</span>
            <div className="header-logo-text">
              <span className="header-title">Production Forensics Lab</span>
              <span className="header-subtitle">A-Level Music Technology</span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="header-nav">
          <Link to="/" className="header-nav-link">Dashboard</Link>
          <Link to="/modules" className="header-nav-link">Modules</Link>
          <Link to="/progress" className="header-nav-link">Progress</Link>
          <Link to="/export" className="header-nav-link">Export</Link>
        </nav>

        {/* User Controls */}
        <div className="header-controls">
          {/* Audio Status Indicator */}
          {audioContextReady ? (
            <div className="audio-status audio-ready" title="Audio Engine Ready">
              <span className="audio-icon">🔊</span>
            </div>
          ) : (
            <button
              className="audio-status audio-disabled"
              onClick={initializeAudioContext}
              title="Click to enable audio"
            >
              <span className="audio-icon">🔇</span>
            </button>
          )}

          {/* Theme Toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {/* Settings Link */}
          <Link to="/settings" className="header-settings-link" title="Settings">
            <span>⚙️</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
