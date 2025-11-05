import { useAppStore } from '@store/appStore'

function Progress() {
  const { userProgress } = useAppStore()

  return (
    <div className="container">
      <h1>Your Progress</h1>
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Overview</h3>
        <p>Total Time Spent: {Math.round(userProgress.totalTimeSpent / 60)} hours</p>
        <p>Sessions: {userProgress.sessionsCount}</p>
        <p>Modules Completed: {userProgress.completedModules.length} / 8</p>
        <p>Achievements: {userProgress.achievements.length}</p>
      </div>
    </div>
  )
}

export default Progress
