import { useAppStore } from '@store/appStore'
import { generateProgressReport, downloadMarkdown } from '@utils/obsidianExport'

function ExportHub() {
  const { userProgress, exportAllData } = useAppStore()

  const handleExportProgress = () => {
    const markdown = generateProgressReport(userProgress)
    downloadMarkdown(markdown, 'progress-report')
  }

  const handleExportJSON = () => {
    const data = exportAllData()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'forensics-lab-data.json'
    link.click()
  }

  return (
    <div className="container">
      <h1>Export Hub</h1>
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Obsidian Integration</h3>
        <p>Export your progress and session data to Obsidian-compatible markdown files.</p>
        <button onClick={handleExportProgress} className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Export Progress Report
        </button>
      </div>

      <div className="card" style={{ marginTop: '1rem' }}>
        <h3>Backup Data</h3>
        <p>Download all your data as JSON for backup or transfer.</p>
        <button onClick={handleExportJSON} className="btn btn-secondary" style={{ marginTop: '1rem' }}>
          Export as JSON
        </button>
      </div>
    </div>
  )
}

export default ExportHub
