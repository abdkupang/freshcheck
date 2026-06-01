'use client'

import { useEffect } from 'react'
import { Brain, Loader2 } from 'lucide-react'
import { loadModel } from '@/lib/ml/model'
import { useScanStore } from '@/store/useScanStore'

export default function ModelLoader() {
  const { modelLoaded, modelLoadProgress, setModelLoaded, setModelLoadProgress } = useScanStore()

  useEffect(() => {
    if (modelLoaded) return
    loadModel((progress) => {
      setModelLoadProgress(progress)
      if (progress >= 100) {
        setTimeout(() => setModelLoaded(true), 300)
      }
    }).catch(() => {
      // Demo mode — treat as loaded
      setModelLoadProgress(100)
      setTimeout(() => setModelLoaded(true), 300)
    })
  }, [modelLoaded, setModelLoaded, setModelLoadProgress])

  if (modelLoaded) return null

  return (
    <div className="fixed inset-0 z-50 bg-cream flex items-center justify-center">
      <div className="text-center max-w-sm px-6">
        <div className="w-16 h-16 rounded-2xl bg-green-pale flex items-center
                        justify-center mx-auto mb-5">
          <Brain size={28} className="text-green-fresh animate-pulse" />
        </div>
        <h2 className="font-serif text-xl font-bold text-green-deep mb-2">
          Memuat Model AI
        </h2>
        <p className="text-sm text-brown-muted mb-6">
          TensorFlow.js sedang memuat model MobileNetV2.
          Proses ini hanya terjadi sekali.
        </p>

        {/* Progress bar */}
        <div className="relative h-2 bg-cream-dark rounded-full overflow-hidden mb-3">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-fresh to-green-light
                       rounded-full transition-all duration-300 ease-out"
            style={{ width: `${modelLoadProgress}%` }}
          />
        </div>
        <div className="flex items-center justify-center gap-2 text-xs text-brown-muted">
          <Loader2 size={12} className="animate-spin" />
          {modelLoadProgress}% — Memuat bobot model...
        </div>

        <p className="text-xs text-brown-muted/60 mt-4">
          Inferensi berjalan sepenuhnya di perangkat Anda.
          Tidak ada data yang dikirim ke server.
        </p>
      </div>
    </div>
  )
}
