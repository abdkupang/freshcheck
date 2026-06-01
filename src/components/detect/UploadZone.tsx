'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import { Upload, Camera, X, ImageIcon, AlertCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { validateUpload } from '@/lib/ml/model'
import type { UploadMethod } from '@/types'

interface UploadZoneProps {
  onImageReady: (file: File, dataUrl: string) => void
  isProcessing: boolean
  currentImageUrl?: string | null
  onClear: () => void
}

export default function UploadZone({
  onImageReady,
  isProcessing,
  currentImageUrl,
  onClear,
}: UploadZoneProps) {
  const fileInputRef  = useRef<HTMLInputElement>(null)
  const videoRef      = useRef<HTMLVideoElement>(null)
  const canvasRef     = useRef<HTMLCanvasElement>(null)

  const [isDragOver, setIsDragOver] = useState(false)
  const [cameraActive, setCameraActive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [method, setMethod] = useState<UploadMethod>('file')

  // Cleanup camera on unmount
  useEffect(() => {
    return () => { stream?.getTracks().forEach(t => t.stop()) }
  }, [stream])

  const handleFile = useCallback(async (file: File) => {
    setError(null)
    const validation = validateUpload(file)
    if (!validation.valid) {
      setError(validation.error ?? 'File tidak valid')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      onImageReady(file, e.target!.result as string)
    }
    reader.readAsDataURL(file)
  }, [onImageReady])

  // Drag events
  const onDragEnter = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(true) }
  const onDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(false) }
  const onDragOver  = (e: React.DragEvent) => { e.preventDefault() }
  const onDrop      = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  // Camera
  const startCamera = async () => {
    setError(null)
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
      })
      setStream(mediaStream)
      setCameraActive(true)
      setMethod('camera')
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
        videoRef.current.play()
      }
    } catch {
      setError('Akses kamera ditolak. Periksa izin kamera di browser Anda.')
    }
  }

  const stopCamera = () => {
    stream?.getTracks().forEach(t => t.stop())
    setStream(null)
    setCameraActive(false)
    if (videoRef.current) videoRef.current.srcObject = null
  }

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return
    const canvas = canvasRef.current
    const video  = videoRef.current
    canvas.width  = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d')!.drawImage(video, 0, 0)
    canvas.toBlob((blob) => {
      if (!blob) return
      const file = new File([blob], 'camera-capture.jpg', { type: 'image/jpeg' })
      const url  = canvas.toDataURL('image/jpeg', 0.85)
      stopCamera()
      onImageReady(file, url)
    }, 'image/jpeg', 0.85)
  }

  const handleClear = () => {
    setError(null)
    stopCamera()
    onClear()
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  // ── Image preview ──
  if (currentImageUrl && !cameraActive) {
    return (
      <div className="relative w-full rounded-3xl overflow-hidden bg-cream-dark border border-green-fresh/20">
        {/* Preview image */}
        <div className="relative">
          <img
            src={currentImageUrl}
            alt="Preview bahan yang akan dideteksi"
            className="w-full max-h-[360px] object-contain bg-cream-dark"
          />
          {isProcessing && (
            <div className="absolute inset-0 bg-green-deep/60 flex flex-col
                            items-center justify-center gap-3 backdrop-blur-sm">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-green-light/30 
                                flex items-center justify-center">
                  <Loader2 size={24} className="text-green-light animate-spin" />
                </div>
                {/* Scan line overlay */}
                <div className="absolute inset-0 overflow-hidden rounded-full">
                  <div className="scan-line w-full" />
                </div>
              </div>
              <p className="text-cream text-sm font-medium">Menganalisis gambar...</p>
              <p className="text-green-light/70 text-xs">Model AI sedang berjalan</p>
            </div>
          )}
        </div>

        {/* Clear button */}
        {!isProcessing && (
          <button
            onClick={handleClear}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-brown/80 
                       text-cream flex items-center justify-center hover:bg-brown
                       transition-colors backdrop-blur-sm"
            aria-label="Hapus gambar"
          >
            <X size={14} />
          </button>
        )}
      </div>
    )
  }

  // ── Camera view ──
  if (cameraActive) {
    return (
      <div className="relative w-full rounded-3xl overflow-hidden bg-green-deep">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full max-h-[360px] object-cover"
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* Viewfinder corners */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-4">
            <div className="viewfinder-corner tl" />
            <div className="viewfinder-corner tr" />
            <div className="viewfinder-corner bl" />
            <div className="viewfinder-corner br" />
            <div className="scan-line" />
          </div>
        </div>

        {/* Camera controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between
                        bg-gradient-to-t from-green-deep/80 to-transparent">
          <button
            onClick={stopCamera}
            className="w-10 h-10 rounded-full bg-white/10 text-cream
                       flex items-center justify-center hover:bg-white/20 transition-colors"
            aria-label="Tutup kamera"
          >
            <X size={18} />
          </button>

          {/* Capture button */}
          <button
            onClick={capturePhoto}
            className="w-16 h-16 rounded-full bg-cream border-4 border-green-light
                       flex items-center justify-center hover:scale-105 transition-transform
                       active:scale-95"
            aria-label="Ambil foto"
          >
            <div className="w-10 h-10 rounded-full bg-green-deep" />
          </button>

          <div className="w-10" />
        </div>
      </div>
    )
  }

  // ── Default upload zone ──
  return (
    <div className="space-y-3">
      <div
        className={cn(
          'upload-zone group',
          isDragOver && 'drag-over border-green-fresh bg-green-pale/50'
        )}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        aria-label="Area upload gambar"
        onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={onFileChange}
          className="sr-only"
          aria-label="Upload gambar"
        />

        <div className="flex flex-col items-center gap-4 text-center px-6 py-8">
          <div className={cn(
            'w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300',
            isDragOver ? 'bg-green-fresh scale-110' : 'bg-green-pale group-hover:bg-green-pale/80'
          )}>
            {isDragOver
              ? <ImageIcon size={28} className="text-cream" />
              : <Upload size={28} className="text-green-fresh" />
            }
          </div>

          <div>
            <p className="font-medium text-green-deep mb-1">
              {isDragOver ? 'Lepaskan gambar di sini' : 'Drag & drop atau klik untuk upload'}
            </p>
            <p className="text-sm text-brown-muted">
              Mendukung JPG, PNG, WebP — maks. 10MB
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-brown-muted">
            <span className="w-8 h-px bg-cream-darker" />
            atau
            <span className="w-8 h-px bg-cream-darker" />
          </div>

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); startCamera() }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-deep text-cream
                       text-sm font-medium hover:bg-green-mid transition-colors"
          >
            <Camera size={15} />
            Buka Kamera
          </button>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200">
          <AlertCircle size={15} className="text-red-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}
    </div>
  )
}
