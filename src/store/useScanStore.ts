import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { PredictionResult, ScanHistoryItem, ScanState } from '@/types'

// ================================
// SCAN STORE
// Manages current scan result + history
// Persisted to localStorage
// ================================

export const useScanStore = create<ScanState>()(
  persist(
    (set, get) => ({
      history: [],
      currentResult: null,
      isProcessing: false,
      modelLoaded: false,
      modelLoadProgress: 0,

      addToHistory: (result: PredictionResult) => {
        const item: ScanHistoryItem = {
          ...result,
          savedAt: new Date(),
        }
        set((state) => ({
          history: [item, ...state.history].slice(0, 100), // max 100 entries
        }))
      },

      removeFromHistory: (id: string) => {
        set((state) => ({
          history: state.history.filter((item) => item.id !== id),
        }))
      },

      clearHistory: () => {
        set({ history: [] })
      },

      setCurrentResult: (result: PredictionResult | null) => {
        set({ currentResult: result })
      },

      setProcessing: (val: boolean) => {
        set({ isProcessing: val })
      },

      setModelLoaded: (val: boolean) => {
        set({ modelLoaded: val })
      },

      setModelLoadProgress: (val: number) => {
        set({ modelLoadProgress: val })
      },
    }),
    {
      name: 'freshcheck-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        history: state.history,
      }),
    }
  )
)

// ================================
// DERIVED SELECTORS
// ================================

export const useHistory = () => useScanStore((s) => s.history)
export const useCurrentResult = () => useScanStore((s) => s.currentResult)
export const useIsProcessing = () => useScanStore((s) => s.isProcessing)
export const useModelLoaded = () => useScanStore((s) => s.modelLoaded)
export const useModelLoadProgress = () => useScanStore((s) => s.modelLoadProgress)

// Stats derived from history
export const useHistoryStats = () => {
  const history = useScanStore((s) => s.history)

  const total = history.length
  const fresh = history.filter((h) => h.status === 'fresh').length
  const medium = history.filter((h) => h.status === 'medium').length
  const spoiled = history.filter((h) => h.status === 'spoiled').length

  const avgConfidence =
    total > 0
      ? Math.round(history.reduce((sum, h) => sum + h.confidence, 0) / total)
      : 0

  const fruitCounts = history.reduce<Record<string, number>>((acc, h) => {
    acc[h.fruit] = (acc[h.fruit] ?? 0) + 1
    return acc
  }, {})

  const mostScanned = Object.entries(fruitCounts).sort((a, b) => b[1] - a[1])[0]

  return {
    total,
    fresh,
    medium,
    spoiled,
    avgConfidence,
    mostScanned: mostScanned ? { fruit: mostScanned[0], count: mostScanned[1] } : null,
    fruitCounts,
  }
}
