// ================================
// FRESHCHECK — Type Definitions
// ================================

export type FreshnessStatus = 'fresh' | 'medium' | 'spoiled'

export type FruitType =
  | 'apple'
  | 'banana'
  | 'orange'
  | 'tomato'
  | 'chili'
  | 'mango'
  | 'grapes'
  | 'strawberry'
  | 'unknown'

export interface FreshnessLabel {
  fruit: FruitType
  status: FreshnessStatus
  label: string  // e.g. "fresh_apple"
}

export interface PredictionResult {
  id: string
  fruit: FruitType
  fruitName: string
  status: FreshnessStatus
  confidence: number          // 0-100
  shelfLife: ShelfLifeEstimate
  recommendation: string
  tips: StorageTip[]
  timestamp: Date
  imageUrl?: string            // data URL or blob URL
  processingTime: number       // ms
}

export interface ShelfLifeEstimate {
  min: number  // days
  max: number  // days
  unit: 'hours' | 'days'
}

export interface StorageTip {
  id: string
  icon: string              // lucide icon name
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
}

export interface ScanHistoryItem extends PredictionResult {
  savedAt: Date
}

export interface UploadValidation {
  valid: boolean
  error?: string
}

export type UploadMethod = 'file' | 'camera' | 'drag'

export interface ModelInfo {
  name: string
  version: string
  accuracy: number
  classes: number
  size: string
  framework: 'tfjs' | 'onnx' | 'teachable-machine'
  lastUpdated: string
}

export interface FruitMeta {
  id: FruitType
  name: string
  nameId: string             // Indonesian name
  emoji: string
  color: string              // tailwind bg class
  description: string
}

// Chart data types
export interface ScanStatPoint {
  date: string
  fresh: number
  medium: number
  spoiled: number
  total: number
}

export interface FruitDistribution {
  fruit: string
  fruitId: FruitType
  count: number
  percentage: number
}

// Store state types
export interface ScanState {
  history: ScanHistoryItem[]
  currentResult: PredictionResult | null
  isProcessing: boolean
  modelLoaded: boolean
  modelLoadProgress: number
  addToHistory: (result: PredictionResult) => void
  removeFromHistory: (id: string) => void
  clearHistory: () => void
  setCurrentResult: (result: PredictionResult | null) => void
  setProcessing: (val: boolean) => void
  setModelLoaded: (val: boolean) => void
  setModelLoadProgress: (val: number) => void
}

// File validation
export const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'] as const
export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

// Status config
export const STATUS_CONFIG: Record<FreshnessStatus, {
  label: string
  labelId: string
  color: string
  bgColor: string
  textColor: string
  dotColor: string
  recommendation: string
}> = {
  fresh: {
    label: 'Fresh',
    labelId: 'Segar',
    color: '#4A8C28',
    bgColor: '#DFF0C8',
    textColor: '#2D5A16',
    dotColor: '#6DBF4A',
    recommendation: 'Masih layak dikonsumsi. Simpan dengan baik untuk menjaga kesegaran.',
  },
  medium: {
    label: 'Medium',
    labelId: 'Menengah',
    color: '#D4831A',
    bgColor: '#FDF3DC',
    textColor: '#A85E0E',
    dotColor: '#F5B731',
    recommendation: 'Sebaiknya segera dikonsumsi dalam 1–2 hari ke depan.',
  },
  spoiled: {
    label: 'Spoiled',
    labelId: 'Busuk',
    color: '#C0392B',
    bgColor: '#FDECEA',
    textColor: '#922B21',
    dotColor: '#E55151',
    recommendation: 'Tidak layak konsumsi. Segera buang untuk menghindari kontaminasi.',
  },
}
