import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

/**
 * Main application store using Zustand
 * Handles global state management with localStorage persistence
 */

const initialState = {
  // User preferences
  theme: 'light',
  difficulty: 'intermediate', // 'beginner', 'intermediate', 'advanced'
  sidebarCollapsed: false,
  audioContextReady: false,

  // User progress tracking
  userProgress: {
    completedModules: [],
    moduleProgress: {
      signalFlow: { completed: false, progress: 0, timeSpent: 0, lastAccessed: null },
      frequencySurgeon: { completed: false, progress: 0, timeSpent: 0, lastAccessed: null },
      compressionLab: { completed: false, progress: 0, timeSpent: 0, lastAccessed: null },
      reverbTimeMachine: { completed: false, progress: 0, timeSpent: 0, lastAccessed: null },
      synthesisPatchBuilder: { completed: false, progress: 0, timeSpent: 0, lastAccessed: null },
      recordingSimulator: { completed: false, progress: 0, timeSpent: 0, lastAccessed: null },
      productionAnalysis: { completed: false, progress: 0, timeSpent: 0, lastAccessed: null },
      examGenerator: { completed: false, progress: 0, timeSpent: 0, lastAccessed: null },
    },
    achievements: [],
    totalTimeSpent: 0,
    sessionsCount: 0,
    lastSession: null,
  },

  // Module-specific data
  moduleData: {
    frequencySurgeon: {
      guessTheFrequencyScores: [],
      eqPresets: [],
    },
    compressionLab: {
      presets: [],
      exerciseScores: [],
    },
    synthesisPatchBuilder: {
      savedPatches: [],
    },
    productionAnalysis: {
      analyzedTracks: [],
    },
    examGenerator: {
      completedQuestions: [],
      scores: [],
    },
  },

  // Export history
  exportHistory: [],
}

export const useAppStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      // ====================================
      // Theme & UI Actions
      // ====================================

      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light'
          document.documentElement.setAttribute('data-theme', newTheme)
          return { theme: newTheme }
        })
      },

      setTheme: (theme) => {
        set({ theme })
        document.documentElement.setAttribute('data-theme', theme)
      },

      toggleSidebar: () => {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }))
      },

      setDifficulty: (difficulty) => {
        set({ difficulty })
      },

      // ====================================
      // Audio Context Management
      // ====================================

      initializeAudioContext: () => {
        set({ audioContextReady: true })
      },

      // ====================================
      // Progress Tracking
      // ====================================

      updateModuleProgress: (moduleId, progressData) => {
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            moduleProgress: {
              ...state.userProgress.moduleProgress,
              [moduleId]: {
                ...state.userProgress.moduleProgress[moduleId],
                ...progressData,
                lastAccessed: new Date().toISOString(),
              },
            },
          },
        }))
      },

      completeModule: (moduleId) => {
        set((state) => {
          const completedModules = state.userProgress.completedModules.includes(moduleId)
            ? state.userProgress.completedModules
            : [...state.userProgress.completedModules, moduleId]

          return {
            userProgress: {
              ...state.userProgress,
              completedModules,
              moduleProgress: {
                ...state.userProgress.moduleProgress,
                [moduleId]: {
                  ...state.userProgress.moduleProgress[moduleId],
                  completed: true,
                  progress: 100,
                  lastAccessed: new Date().toISOString(),
                },
              },
            },
          }
        })
      },

      addAchievement: (achievement) => {
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            achievements: [...state.userProgress.achievements, {
              ...achievement,
              unlockedAt: new Date().toISOString(),
            }],
          },
        }))
      },

      incrementSessionTime: (moduleId, timeInMinutes) => {
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            totalTimeSpent: state.userProgress.totalTimeSpent + timeInMinutes,
            moduleProgress: {
              ...state.userProgress.moduleProgress,
              [moduleId]: {
                ...state.userProgress.moduleProgress[moduleId],
                timeSpent: state.userProgress.moduleProgress[moduleId].timeSpent + timeInMinutes,
              },
            },
          },
        }))
      },

      startSession: () => {
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            sessionsCount: state.userProgress.sessionsCount + 1,
            lastSession: new Date().toISOString(),
          },
        }))
      },

      // ====================================
      // Module-Specific Data Management
      // ====================================

      saveModuleData: (moduleId, dataKey, data) => {
        set((state) => ({
          moduleData: {
            ...state.moduleData,
            [moduleId]: {
              ...state.moduleData[moduleId],
              [dataKey]: data,
            },
          },
        }))
      },

      addToModuleArray: (moduleId, arrayKey, item) => {
        set((state) => ({
          moduleData: {
            ...state.moduleData,
            [moduleId]: {
              ...state.moduleData[moduleId],
              [arrayKey]: [...(state.moduleData[moduleId]?.[arrayKey] || []), item],
            },
          },
        }))
      },

      // ====================================
      // Export Management
      // ====================================

      addExport: (exportData) => {
        set((state) => ({
          exportHistory: [
            {
              ...exportData,
              timestamp: new Date().toISOString(),
              id: `export-${Date.now()}`,
            },
            ...state.exportHistory,
          ].slice(0, 50), // Keep last 50 exports
        }))
      },

      clearExportHistory: () => {
        set({ exportHistory: [] })
      },

      // ====================================
      // Data Management
      // ====================================

      loadProgress: () => {
        // Progress is automatically loaded from localStorage by persist middleware
        // This method exists for manual refresh if needed
        const state = get()
        console.log('Progress loaded:', state.userProgress)
      },

      exportAllData: () => {
        const state = get()
        return {
          exportDate: new Date().toISOString(),
          userProgress: state.userProgress,
          moduleData: state.moduleData,
          exportHistory: state.exportHistory,
          preferences: {
            theme: state.theme,
            difficulty: state.difficulty,
          },
        }
      },

      importData: (data) => {
        if (data.userProgress) {
          set({ userProgress: data.userProgress })
        }
        if (data.moduleData) {
          set({ moduleData: data.moduleData })
        }
        if (data.exportHistory) {
          set({ exportHistory: data.exportHistory })
        }
        if (data.preferences) {
          set({
            theme: data.preferences.theme,
            difficulty: data.preferences.difficulty,
          })
          document.documentElement.setAttribute('data-theme', data.preferences.theme)
        }
      },

      resetAllProgress: () => {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
          set({
            userProgress: initialState.userProgress,
            moduleData: initialState.moduleData,
            exportHistory: [],
          })
        }
      },

      resetModuleProgress: (moduleId) => {
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            completedModules: state.userProgress.completedModules.filter(id => id !== moduleId),
            moduleProgress: {
              ...state.userProgress.moduleProgress,
              [moduleId]: {
                completed: false,
                progress: 0,
                timeSpent: 0,
                lastAccessed: null,
              },
            },
          },
        }))
      },
    }),
    {
      name: 'forensics-lab-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        difficulty: state.difficulty,
        sidebarCollapsed: state.sidebarCollapsed,
        userProgress: state.userProgress,
        moduleData: state.moduleData,
        exportHistory: state.exportHistory,
      }),
    }
  )
)

export default useAppStore
