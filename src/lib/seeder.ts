/**
 * FreshCheck — Demo Seeder
 * Run in browser console or as a script to populate localStorage
 * with realistic dummy scan history for testing/demo purposes.
 */

import type { ScanHistoryItem } from '../types'

const DUMMY_HISTORY: ScanHistoryItem[] = [
  {
    id: 'seed-001',
    fruit: 'apple',
    fruitName: 'Apel',
    status: 'fresh',
    confidence: 96,
    shelfLife: { min: 7, max: 14, unit: 'days' },
    recommendation: 'Apel dalam kondisi segar dan layak dikonsumsi. Masih bisa disimpan 7–14 hari lagi.',
    tips: [],
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    savedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    processingTime: 412,
  },
  {
    id: 'seed-002',
    fruit: 'banana',
    fruitName: 'Pisang',
    status: 'medium',
    confidence: 89,
    shelfLife: { min: 1, max: 2, unit: 'days' },
    recommendation: 'Pisang mulai menunjukkan tanda penurunan kualitas. Sebaiknya dikonsumsi dalam 1–2 hari.',
    tips: [],
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    savedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    processingTime: 380,
  },
  {
    id: 'seed-003',
    fruit: 'tomato',
    fruitName: 'Tomat',
    status: 'fresh',
    confidence: 93,
    shelfLife: { min: 5, max: 10, unit: 'days' },
    recommendation: 'Tomat dalam kondisi segar. Masih bisa disimpan 5–10 hari lagi.',
    tips: [],
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    savedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    processingTime: 445,
  },
  {
    id: 'seed-004',
    fruit: 'orange',
    fruitName: 'Jeruk',
    status: 'medium',
    confidence: 72,
    shelfLife: { min: 2, max: 5, unit: 'days' },
    recommendation: 'Jeruk mulai menunjukkan tanda penurunan. Konsumsi dalam 2–5 hari.',
    tips: [],
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    savedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    processingTime: 521,
  },
  {
    id: 'seed-005',
    fruit: 'chili',
    fruitName: 'Cabai',
    status: 'spoiled',
    confidence: 88,
    shelfLife: { min: 0, max: 0, unit: 'days' },
    recommendation: 'Cabai sudah tidak layak dikonsumsi. Segera buang.',
    tips: [],
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    savedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    processingTime: 398,
  },
]

/**
 * Call this in the browser console to seed demo data:
 *   import('/src/lib/seeder').then(m => m.seedDemoData())
 */
export function seedDemoData(): void {
  const stored = {
    state: { history: DUMMY_HISTORY },
    version: 0,
  }
  localStorage.setItem('freshcheck-store', JSON.stringify(stored))
  console.log(`[FreshCheck Seeder] ${DUMMY_HISTORY.length} entri dummy berhasil ditambahkan.`)
  console.log('Refresh halaman untuk melihat perubahan.')
}

export function clearDemoData(): void {
  localStorage.removeItem('freshcheck-store')
  console.log('[FreshCheck Seeder] Data dummy dihapus.')
}

export { DUMMY_HISTORY }
