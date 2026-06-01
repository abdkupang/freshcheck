'use client'

import { useState } from 'react'
import { Trash2, Search, SlidersHorizontal, BarChart3, History } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts'
import { useScanStore, useHistory, useHistoryStats } from '@/store/useScanStore'
import { getStatusClasses, formatRelative, formatShelfLife, cn } from '@/lib/utils'
import { STATUS_CONFIG } from '@/types'
import { FRUITS_META } from '@/lib/ml/labels'
import type { ScanHistoryItem, FreshnessStatus } from '@/types'

const STATUS_FILTER: Array<{ value: FreshnessStatus | 'all'; label: string }> = [
  { value: 'all',     label: 'Semua' },
  { value: 'fresh',   label: 'Segar' },
  { value: 'medium',  label: 'Menengah' },
  { value: 'spoiled', label: 'Busuk' },
]

const PIE_COLORS: Record<FreshnessStatus, string> = {
  fresh:   '#4A8C28',
  medium:  '#D4831A',
  spoiled: '#C0392B',
}

export default function HistoryPage() {
  const history = useHistory()
  const stats   = useHistoryStats()
  const { removeFromHistory, clearHistory } = useScanStore()

  const [query,      setQuery]      = useState('')
  const [filter,     setFilter]     = useState<FreshnessStatus | 'all'>('all')
  const [showChart,  setShowChart]  = useState(true)
  const [confirmClear, setConfirmClear] = useState(false)

  const filtered = history
    .filter((h) => filter === 'all' || h.status === filter)
    .filter((h) =>
      !query || h.fruitName.toLowerCase().includes(query.toLowerCase())
    )

  const pieData = [
    { name: 'Segar',    value: stats.fresh,   status: 'fresh'   as FreshnessStatus },
    { name: 'Menengah', value: stats.medium,  status: 'medium'  as FreshnessStatus },
    { name: 'Busuk',    value: stats.spoiled, status: 'spoiled' as FreshnessStatus },
  ].filter(d => d.value > 0)

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
          <div>
            <div className="section-tag mb-2">
              <History size={12} />
              Riwayat Scan
            </div>
            <h1 className="font-serif text-3xl font-bold text-green-deep">
              {stats.total} scan tersimpan
            </h1>
          </div>
          {stats.total > 0 && (
            <button
              onClick={() => setConfirmClear(true)}
              className="btn-ghost text-red-600 hover:bg-red-50"
            >
              <Trash2 size={14} />
              Hapus Semua
            </button>
          )}
        </div>

        {stats.total === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-cream-dark flex items-center
                            justify-center mb-4">
              <History size={28} className="text-brown-muted" />
            </div>
            <h2 className="font-serif text-xl font-bold text-green-deep mb-2">
              Belum ada riwayat
            </h2>
            <p className="text-brown-muted text-sm max-w-xs">
              Lakukan scan pertama Anda. Hasil akan otomatis tersimpan di sini.
            </p>
          </div>
        ) : (
          <>
            {/* Stats cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                { label: 'Total Scan',     value: stats.total,          color: 'text-green-deep'  },
                { label: 'Rata-rata Conf', value: `${stats.avgConfidence}%`, color: 'text-green-fresh' },
                { label: 'Segar',          value: stats.fresh,          color: 'text-green-mid'   },
                { label: 'Busuk',          value: stats.spoiled,        color: 'text-red-600'      },
              ].map(({ label, value, color }) => (
                <div key={label} className="card py-4">
                  <div className={cn('font-serif text-2xl font-bold mb-0.5', color)}>
                    {value}
                  </div>
                  <div className="text-xs text-brown-muted">{label}</div>
                </div>
              ))}
            </div>

            {/* Chart toggle */}
            <button
              onClick={() => setShowChart(!showChart)}
              className="flex items-center gap-2 text-sm text-brown-muted hover:text-green-deep
                         mb-4 transition-colors"
            >
              <BarChart3 size={14} />
              {showChart ? 'Sembunyikan' : 'Tampilkan'} grafik distribusi
            </button>

            <AnimatePresence>
              {showChart && stats.total > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mb-6"
                >
                  <div className="card">
                    <h3 className="font-serif font-semibold text-green-deep mb-4">
                      Distribusi Status Kesegaran
                    </h3>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={80}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {pieData.map((entry) => (
                              <Cell
                                key={entry.status}
                                fill={PIE_COLORS[entry.status]}
                              />
                            ))}
                          </Pie>
                          <Tooltip
                            formatter={(val) => [`${val} scan`, '']}
                            contentStyle={{
                              background: '#FAF7F0',
                              border: '1px solid #DFF0C8',
                              borderRadius: 12,
                              fontSize: 13,
                            }}
                          />
                          <Legend
                            iconType="circle"
                            iconSize={8}
                            formatter={(value) => (
                              <span style={{ color: '#7A6E5F', fontSize: 13 }}>{value}</span>
                            )}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Filters */}
            <div className="flex gap-3 mb-5 flex-wrap">
              <div className="relative flex-1 min-w-[180px]">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2
                                             text-brown-muted pointer-events-none" />
                <input
                  type="text"
                  placeholder="Cari buah atau sayur..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-cream-darker
                             text-sm text-green-deep placeholder:text-brown-muted/60
                             focus:outline-none focus:border-green-light transition-colors"
                />
              </div>
              <div className="flex gap-1.5">
                {STATUS_FILTER.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setFilter(value)}
                    className={cn(
                      'px-3.5 py-2 rounded-xl text-xs font-medium transition-all',
                      filter === value
                        ? 'bg-green-deep text-cream'
                        : 'bg-white border border-cream-darker text-brown-muted hover:bg-cream-dark'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* History list */}
            <div className="space-y-3">
              <AnimatePresence>
                {filtered.length === 0 ? (
                  <div className="text-center py-12 text-brown-muted text-sm">
                    Tidak ada hasil yang cocok dengan filter.
                  </div>
                ) : (
                  filtered.map((item, idx) => (
                    <HistoryItem
                      key={item.id}
                      item={item}
                      index={idx}
                      onRemove={() => removeFromHistory(item.id)}
                    />
                  ))
                )}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>

      {/* Confirm clear dialog */}
      <AnimatePresence>
        {confirmClear && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brown/30 backdrop-blur-sm
                       flex items-center justify-center px-4"
            onClick={() => setConfirmClear(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-scan"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-serif text-lg font-bold text-green-deep mb-2">
                Hapus semua riwayat?
              </h3>
              <p className="text-sm text-brown-muted mb-5">
                Seluruh {stats.total} hasil scan akan dihapus secara permanen.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setConfirmClear(false)}
                  className="flex-1 btn-secondary"
                >
                  Batal
                </button>
                <button
                  onClick={() => { clearHistory(); setConfirmClear(false) }}
                  className="flex-1 btn-primary bg-red-600 hover:bg-red-700"
                >
                  Hapus Semua
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── History item card ──────────────────────────────────────────────────────────
function HistoryItem({
  item,
  index,
  onRemove,
}: {
  item: ScanHistoryItem
  index: number
  onRemove: () => void
}) {
  const fruitMeta   = FRUITS_META[item.fruit]
  const statusCfg   = STATUS_CONFIG[item.status]
  const classes     = getStatusClasses(item.status)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
      transition={{ delay: index * 0.04 }}
      className="bg-white rounded-2xl border border-cream-darker
                 hover:border-green-light hover:shadow-card
                 transition-all duration-200 overflow-hidden"
    >
      <div className="flex items-center gap-4 p-4">
        {/* Thumbnail or emoji */}
        <div className={cn(
          'w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl',
          classes.bg
        )}>
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.fruitName}
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            fruitMeta.emoji
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-serif font-semibold text-green-deep">
              {item.fruitName}
            </span>
            <span className={cn('text-xs font-semibold px-2 py-0.5 rounded-full', classes.bg, classes.text)}>
              {statusCfg.labelId}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-brown-muted flex-wrap">
            <span>{item.confidence}% confidence</span>
            <span className="w-1 h-1 rounded-full bg-cream-darker" />
            <span>Simpan: {formatShelfLife(item.shelfLife)}</span>
            <span className="w-1 h-1 rounded-full bg-cream-darker" />
            <span>{formatRelative(item.timestamp)}</span>
          </div>
        </div>

        {/* Remove */}
        <button
          onClick={onRemove}
          className="w-8 h-8 rounded-xl text-brown-muted hover:bg-red-50 hover:text-red-600
                     flex items-center justify-center transition-colors flex-shrink-0"
          aria-label="Hapus dari riwayat"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  )
}
