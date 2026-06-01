'use client'

import { useState } from 'react'
import {
  Clock, Zap, Download, BookmarkPlus, Share2,
  CheckCircle, AlertTriangle, XCircle, ChevronDown, ChevronUp,
} from 'lucide-react'
import { cn, getStatusClasses, formatShelfLife, formatProcessingTime, formatDate } from '@/lib/utils'
import { STATUS_CONFIG } from '@/types'
import { FRUITS_META } from '@/lib/ml/labels'
import type { PredictionResult } from '@/types'
import StorageTips from './StorageTips'

interface ResultCardProps {
  result: PredictionResult
  onSave?: () => void
  saved?: boolean
}

const STATUS_ICON = {
  fresh:   CheckCircle,
  medium:  AlertTriangle,
  spoiled: XCircle,
}

export default function ResultCard({ result, onSave, saved = false }: ResultCardProps) {
  const [showTips, setShowTips] = useState(false)

  const statusCfg = STATUS_CONFIG[result.status]
  const fruitMeta = FRUITS_META[result.fruit]
  const StatusIcon = STATUS_ICON[result.status]
  const classes = getStatusClasses(result.status)

  const confidenceBarClass = {
    fresh:   'confidence-fill-fresh',
    medium:  'confidence-fill-medium',
    spoiled: 'confidence-fill-spoiled',
  }[result.status]

  const handleDownload = () => {
    const data = JSON.stringify({
      fruit: result.fruitName,
      status: statusCfg.labelId,
      confidence: `${result.confidence}%`,
      shelfLife: formatShelfLife(result.shelfLife),
      recommendation: result.recommendation,
      timestamp: formatDate(result.timestamp),
    }, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url
    a.download = `freshcheck-${result.fruit}-${result.status}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleShare = async () => {
    const text = `FreshCheck: ${result.fruitName} — ${statusCfg.labelId} (${result.confidence}% confidence). ${result.recommendation}`
    if (navigator.share) {
      await navigator.share({ title: 'FreshCheck Hasil Scan', text })
    } else {
      await navigator.clipboard.writeText(text)
    }
  }

  return (
    <div className="animate-fade-in-up">
      {/* Main result */}
      <div className={cn(
        'rounded-3xl border-2 overflow-hidden',
        result.status === 'fresh'   && 'border-green-light',
        result.status === 'medium'  && 'border-amber-light',
        result.status === 'spoiled' && 'border-red-200',
      )}>
        {/* Header */}
        <div className={cn('px-6 py-5 flex items-center justify-between', classes.bg)}>
          <div className="flex items-center gap-3">
            <span className="text-3xl" role="img" aria-label={fruitMeta.nameId}>
              {fruitMeta.emoji}
            </span>
            <div>
              <h3 className="font-serif font-bold text-xl text-green-deep">
                {result.fruitName}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={cn('w-2 h-2 rounded-full', classes.dot)} />
                <span className={cn('text-sm font-semibold', classes.text)}>
                  {statusCfg.labelId}
                </span>
              </div>
            </div>
          </div>
          <StatusIcon
            size={32}
            className={cn(
              result.status === 'fresh'   && 'text-green-fresh',
              result.status === 'medium'  && 'text-amber-fresh',
              result.status === 'spoiled' && 'text-red-600',
            )}
          />
        </div>

        {/* Confidence bar */}
        <div className="px-6 pt-5 pb-2 bg-white">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-medium text-brown-muted">Confidence Score</span>
            <span className="font-serif font-bold text-xl text-green-deep">
              {result.confidence}%
            </span>
          </div>
          <div className="confidence-track">
            <div
              className={confidenceBarClass}
              style={{ width: `${result.confidence}%` }}
            />
          </div>
        </div>

        {/* Meta info */}
        <div className="px-6 py-4 bg-white grid grid-cols-2 gap-3">
          <div className="bg-cream rounded-xl p-3">
            <div className="text-xs text-brown-muted mb-1 flex items-center gap-1">
              <Clock size={11} />
              Estimasi Masa Simpan
            </div>
            <div className="font-serif font-semibold text-green-deep text-sm">
              {formatShelfLife(result.shelfLife)}
            </div>
          </div>
          <div className="bg-cream rounded-xl p-3">
            <div className="text-xs text-brown-muted mb-1 flex items-center gap-1">
              <Zap size={11} />
              Waktu Inferensi
            </div>
            <div className="font-serif font-semibold text-green-deep text-sm">
              {formatProcessingTime(result.processingTime)}
            </div>
          </div>
        </div>

        {/* Recommendation */}
        <div className="px-6 pb-5 bg-white">
          <div className={cn(
            'p-4 rounded-2xl border text-sm leading-relaxed',
            classes.bg, classes.border
          )}>
            <p className="font-medium mb-1" style={{ color: statusCfg.textColor }}>
              Rekomendasi AI
            </p>
            <p className="text-brown-muted">{result.recommendation}</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="px-6 pb-5 bg-white flex items-center gap-2 flex-wrap">
          {onSave && (
            <button
              onClick={onSave}
              disabled={saved}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium',
                'transition-all duration-200',
                saved
                  ? 'bg-green-pale text-green-mid cursor-default'
                  : 'bg-green-deep text-cream hover:bg-green-mid'
              )}
            >
              <BookmarkPlus size={14} />
              {saved ? 'Tersimpan' : 'Simpan'}
            </button>
          )}
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium
                       bg-cream-dark text-brown-muted hover:bg-cream-darker
                       transition-colors"
          >
            <Download size={14} />
            Unduh
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium
                       bg-cream-dark text-brown-muted hover:bg-cream-darker
                       transition-colors"
          >
            <Share2 size={14} />
            Bagikan
          </button>
        </div>

        {/* Storage tips toggle */}
        <div className="border-t border-cream-dark bg-white">
          <button
            onClick={() => setShowTips(!showTips)}
            className="w-full px-6 py-3.5 flex items-center justify-between
                       text-sm font-medium text-brown-muted hover:text-green-deep
                       hover:bg-cream transition-colors"
          >
            <span>Tips Penyimpanan ({result.tips.length} tips)</span>
            {showTips ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {showTips && (
            <div className="px-6 pb-5">
              <StorageTips tips={result.tips} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
