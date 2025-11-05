import { useAppStore } from '@store/appStore'

function Settings() {
  const { theme, setTheme, difficulty, setDifficulty, resetAllProgress } = useAppStore()

  return (
    <div className="container">
      <h1>Settings</h1>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Appearance</h3>
        <div style={{ marginTop: '1rem' }}>
          <label>Theme: </label>
          <select value={theme} onChange={(e) => setTheme(e.target.value)} className="input">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </div>

      <div className="card" style={{ marginTop: '1rem' }}>
        <h3>Difficulty Level</h3>
        <div style={{ marginTop: '1rem' }}>
          <label>Level: </label>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="input">
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      <div className="card" style={{ marginTop: '1rem' }}>
        <h3>Data Management</h3>
        <button onClick={resetAllProgress} className="btn btn-danger" style={{ marginTop: '1rem' }}>
          Reset All Progress
        </button>
      </div>
    </div>
  )
}

export default Settings
