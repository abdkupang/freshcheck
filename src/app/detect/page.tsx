'use client'

import { useState, useRef, useCallback } from 'react'
import { Camera, RotateCcw, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import UploadZone from '@/components/detect/UploadZone'
import ResultCard from '@/components/detect/ResultCard'
import ModelLoader from '@/components/detect/ModelLoader'
import { predictDemo, fileToImageElement } from '@/lib/ml/model'
import { useScanStore, useModelLoaded } from '@/store/useScanStore'
import { checkRateLimit, compressImage } from '@/lib/utils'
import type { PredictionResult } from '@/types'

export default function DetectPage() {
  const modelLoaded = useModelLoaded()
  const { isProcessing, setProcessing, setCurrentResult, addToHistory } = useScanStore()

  const [imageUrl, setImageUrl]   = useState<string | null>(null)
  const [result, setResult]       = useState<PredictionResult | null>(null)
  const [saved, setSaved]         = useState(false)
  const [error, setError]         = useState<string | null>(null)
  const imageRef                  = useRef<HTMLImageElement | null>(null)

  const handleImageReady = useCallback(async (file: File, dataUrl: string) => {
    setError(null)
    setResult(null)
    setSaved(false)
    setImageUrl(dataUrl)

    // Rate limit: max 10 scans per minute per session
    if (!checkRateLimit('scan', 10, 60_000)) {
      setError('Terlalu banyak permintaan. Tunggu sebentar sebelum scan lagi.')
      return
    }

    setProcessing(true)
    try {
      // Load image element for inference
      const { img, dataUrl: compressed } = await fileToImageElement(file)
      imageRef.current = img

      // Compress for storage
      const thumbUrl = await compressImage(compressed, 640, 0.75)

      // Run inference (demo mode until real model is placed in /public/models/)
      const prediction = await predictDemo(thumbUrl)

      setResult(prediction)
      setCurrentResult(prediction)
    } catch (err) {
      console.error(err)
      setError('Analisis gagal. Coba gunakan gambar yang lebih jelas.')
    } finally {
      setProcessing(false)
    }
  }, [setProcessing, setCurrentResult])

  const handleSave = () => {
    if (!result) return
    addToHistory(result)
    setSaved(true)
  }

  const handleReset = () => {
    setImageUrl(null)
    setResult(null)
    setSaved(false)
    setError(null)
    setCurrentResult(null)
    imageRef.current = null
  }

  return (
    <>
      <ModelLoader />

      <div className="min-h-screen bg-cream pt-20">
        <div className="max-w-5xl mx-auto px-4 py-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="section-tag justify-center mb-3">
              <Camera size={12} />
              Deteksi Kesegaran
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-green-deep mb-3">
              Analisis <em className="italic text-green-fresh">Bahan Pangan</em>
            </h1>
            <p className="text-brown-muted max-w-md mx-auto text-sm leading-relaxed">
              Upload foto atau gunakan kamera. Model AI akan menganalisis
              tingkat kesegaran dalam hitungan detik.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Left — upload + result */}
            <div className="space-y-5">
              <UploadZone
                onImageReady={handleImageReady}
                isProcessing={isProcessing}
                currentImageUrl={imageUrl}
                onClear={handleReset}
              />

              {/* Error */}
              {error && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-700">
                  {error}
                </div>
              )}

              {/* Reset button */}
              {(imageUrl || result) && !isProcessing && (
                <button onClick={handleReset} className="btn-ghost w-full justify-center">
                  <RotateCcw size={14} />
                  Scan Ulang
                </button>
              )}
            </div>

            {/* Right — result or placeholder */}
            <div>
              <AnimatePresence mode="wait">
                {result ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                  >
                    <ResultCard result={result} onSave={handleSave} saved={saved} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-72
                               rounded-3xl border-2 border-dashed border-cream-darker
                               text-center px-8"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-cream-dark flex items-center
                                    justify-center mb-4">
                      <Sparkles size={24} className="text-brown-muted" />
                    </div>
                    <p className="font-medium text-green-deep mb-1">
                      Hasil analisis akan muncul di sini
                    </p>
                    <p className="text-sm text-brown-muted leading-relaxed">
                      Upload gambar buah atau sayur untuk memulai deteksi AI
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Info chips */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {[
              { icon: '🔒', label: 'Inferensi 100% di browser' },
              { icon: '⚡', label: 'Rata-rata < 1 detik' },
              { icon: '📵', label: 'Bisa offline setelah load' },
              { icon: '🌿', label: 'Model ringan (MobileNetV2)' },
            ].map(({ icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full
                           bg-white border border-cream-darker text-xs text-brown-muted"
              >
                <span>{icon}</span>
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
