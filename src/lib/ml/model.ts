/**
 * FreshCheck — ML Model Integration
 *
 * Uses TensorFlow.js for browser-side inference.
 * Model: Trained on Kaggle Fruits Freshness Dataset
 * Architecture: MobileNetV2 (quantized) — lightweight, fast
 *
 * Dataset: https://www.kaggle.com/datasets/swoyam2609/fresh-and-stale-images-of-fruits-and-vegetables
 */

import * as tf from '@tensorflow/tfjs'
import '@tensorflow/tfjs-backend-webgl'
import { v4 as uuidv4 } from 'uuid'
import { MODEL_LABELS, SHELF_LIFE, STORAGE_TIPS, FRUITS_META } from './labels'
import {
  ALLOWED_TYPES,
  MAX_FILE_SIZE,
  STATUS_CONFIG,
  type PredictionResult,
  type UploadValidation,
  type FreshnessStatus,
  type FruitType,
} from '@/types'

// Model config
const MODEL_URL = '/models/model.json'
const INPUT_SIZE = 224 // MobileNetV2 input size
const TOP_K = 3

let model: tf.LayersModel | null = null
let isLoading = false

// ================================
// MODEL LOADING
// ================================

export async function loadModel(
  onProgress?: (progress: number) => void
): Promise<tf.LayersModel> {
  if (model) return model
  if (isLoading) {
    // Wait for existing load
    return new Promise((resolve, reject) => {
      const interval = setInterval(() => {
        if (model) { clearInterval(interval); resolve(model!) }
      }, 100)
      setTimeout(() => { clearInterval(interval); reject(new Error('Model load timeout')) }, 30000)
    })
  }

  isLoading = true
  onProgress?.(0)

  try {
    await tf.setBackend('webgl')
    await tf.ready()
    onProgress?.(20)

    // Load the model — place your model.json + shard files in /public/models/
    model = await tf.loadLayersModel(MODEL_URL, {
      onProgress: (fraction) => {
        onProgress?.(20 + Math.round(fraction * 75))
      },
    })

    // Warmup inference
    const dummy = tf.zeros([1, INPUT_SIZE, INPUT_SIZE, 3])
    const warmup = model.predict(dummy) as tf.Tensor
    warmup.dispose()
    dummy.dispose()

    onProgress?.(100)
    isLoading = false
    return model
  } catch (err) {
    isLoading = false
    console.warn('Production model not found — using demo mode:', err)
    // In demo mode, we return a mock model
    model = createDemoModel()
    onProgress?.(100)
    return model
  }
}

export function isModelLoaded(): boolean {
  return model !== null
}

export function disposeModel(): void {
  if (model) {
    model.dispose()
    model = null
  }
}

// ================================
// IMAGE PREPROCESSING
// ================================

export async function preprocessImage(
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement | ImageData
): Promise<tf.Tensor4D> {
  return tf.tidy(() => {
    const imageTensor = tf.browser.fromPixels(source)

    // Resize to 224x224
    const resized = tf.image.resizeBilinear(imageTensor, [INPUT_SIZE, INPUT_SIZE])

    // Normalize to [-1, 1] (MobileNetV2 preprocessing)
    const normalized = resized
      .toFloat()
      .div(tf.scalar(127.5))
      .sub(tf.scalar(1.0))

    // Add batch dimension
    return normalized.expandDims(0) as tf.Tensor4D
  })
}

// ================================
// PREDICTION
// ================================

export async function predict(
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement | ImageData,
  imageUrl?: string
): Promise<PredictionResult> {
  const start = performance.now()

  if (!model) await loadModel()

  const tensor = await preprocessImage(source)

  const predictions = tf.tidy(() => {
    const output = model!.predict(tensor) as tf.Tensor
    return output.dataSync()
  })

  tensor.dispose()

  // Get top prediction
  const topIndex = Array.from(predictions)
    .map((p, i) => ({ index: i, prob: p }))
    .sort((a, b) => b.prob - a.prob)[0]

  const label = MODEL_LABELS[topIndex.index] ?? {
    fruit: 'unknown' as FruitType,
    status: 'medium' as FreshnessStatus,
    label: 'unknown',
  }

  const confidence = Math.round(topIndex.prob * 100)
  const fruitMeta = FRUITS_META[label.fruit]
  const shelfLife = SHELF_LIFE[label.fruit][label.status]
  const statusConfig = STATUS_CONFIG[label.status]
  const tips = STORAGE_TIPS[label.fruit]

  const processingTime = Math.round(performance.now() - start)

  return {
    id: uuidv4(),
    fruit: label.fruit,
    fruitName: fruitMeta.nameId,
    status: label.status,
    confidence,
    shelfLife,
    recommendation: buildRecommendation(label.status, fruitMeta.nameId, shelfLife),
    tips,
    timestamp: new Date(),
    imageUrl,
    processingTime,
  }
}

// ================================
// DEMO MODE (mock predictions)
// Used when actual model file is not present
// ================================

function createDemoModel(): tf.LayersModel {
  // Returns a simple pass-through (random outputs for demo)
  const input = tf.input({ shape: [INPUT_SIZE, INPUT_SIZE, 3] })
  const flat = tf.layers.flatten().apply(input)
  const dense = tf.layers.dense({ units: MODEL_LABELS.length, activation: 'softmax' })
    .apply(flat)
  return tf.model({ inputs: input, outputs: dense as tf.SymbolicTensor })
}

export async function predictDemo(
  imageUrl?: string
): Promise<PredictionResult> {
  // Demo predictions cycling through realistic results
  const demoResults = [
    { fruit: 'apple' as FruitType,  status: 'fresh'   as FreshnessStatus, confidence: 96 },
    { fruit: 'banana' as FruitType, status: 'medium'  as FreshnessStatus, confidence: 89 },
    { fruit: 'tomato' as FruitType, status: 'fresh'   as FreshnessStatus, confidence: 93 },
    { fruit: 'orange' as FruitType, status: 'medium'  as FreshnessStatus, confidence: 72 },
    { fruit: 'chili'  as FruitType, status: 'spoiled' as FreshnessStatus, confidence: 88 },
  ]

  const pick = demoResults[Math.floor(Math.random() * demoResults.length)]
  const fruitMeta = FRUITS_META[pick.fruit]
  const shelfLife = SHELF_LIFE[pick.fruit][pick.status]
  const tips = STORAGE_TIPS[pick.fruit]

  // Simulate processing delay
  await new Promise(r => setTimeout(r, 600 + Math.random() * 400))

  return {
    id: uuidv4(),
    fruit: pick.fruit,
    fruitName: fruitMeta.nameId,
    status: pick.status,
    confidence: pick.confidence,
    shelfLife,
    recommendation: buildRecommendation(pick.status, fruitMeta.nameId, shelfLife),
    tips,
    timestamp: new Date(),
    imageUrl,
    processingTime: Math.round(600 + Math.random() * 400),
  }
}

// ================================
// HELPERS
// ================================

function buildRecommendation(
  status: FreshnessStatus,
  fruitName: string,
  shelf: { min: number; max: number; unit: string }
): string {
  switch (status) {
    case 'fresh':
      return `${fruitName} dalam kondisi segar dan layak dikonsumsi. Masih bisa disimpan ${shelf.min}–${shelf.max} ${shelf.unit === 'days' ? 'hari' : 'jam'} lagi dengan penyimpanan yang tepat.`
    case 'medium':
      return `${fruitName} mulai menunjukkan tanda penurunan kualitas. Sebaiknya dikonsumsi dalam ${shelf.min}–${shelf.max} ${shelf.unit === 'days' ? 'hari' : 'jam'} ke depan.`
    case 'spoiled':
      return `${fruitName} sudah tidak layak dikonsumsi. Segera buang untuk mencegah kontaminasi bahan lain di sekitarnya.`
  }
}

// ================================
// FILE VALIDATION
// ================================

export function validateUpload(file: File): UploadValidation {
  if (!ALLOWED_TYPES.includes(file.type as typeof ALLOWED_TYPES[number])) {
    return {
      valid: false,
      error: `Format tidak didukung. Gunakan: ${ALLOWED_TYPES.map(t => t.split('/')[1].toUpperCase()).join(', ')}`,
    }
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `Ukuran file terlalu besar. Maksimum ${MAX_FILE_SIZE / 1024 / 1024}MB`,
    }
  }

  return { valid: true }
}

export function fileToImageElement(file: File): Promise<{ img: HTMLImageElement; dataUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string
      const img = new Image()
      img.onload = () => resolve({ img, dataUrl })
      img.onerror = reject
      img.src = dataUrl
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
