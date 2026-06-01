import { BookOpen } from 'lucide-react'
import { FRUITS_META, STORAGE_TIPS } from '@/lib/ml/labels'
import StorageTips from '@/components/detect/StorageTips'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Tips Penyimpanan' }

const FEATURED_FRUITS = ['apple', 'banana', 'orange', 'tomato', 'chili'] as const

export default function TipsPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-4xl mx-auto px-4 py-12">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-tag justify-center mb-3">
            <BookOpen size={12} />
            Panduan Penyimpanan
          </div>
          <h1 className="font-serif text-4xl font-bold text-green-deep mb-3">
            Tips <em className="italic text-green-fresh">Simpan Bahan</em>
          </h1>
          <p className="text-brown-muted max-w-md mx-auto leading-relaxed">
            Simpan buah dan sayur dengan benar untuk memperpanjang
            masa kesegaran dan mengurangi pemborosan pangan.
          </p>
        </div>

        {/* General tips */}
        <div className="card mb-8 bg-green-deep text-cream border-0">
          <h2 className="font-serif text-xl font-bold mb-4 text-cream">
            Tips Umum Penyimpanan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { title: 'Jangan campurkan buah dan sayur', desc: 'Buah melepas gas etilen yang mempercepat pematangan sayuran.' },
              { title: 'Perhatikan suhu optimal', desc: 'Sebagian besar sayuran butuh kulkas, sementara buah tropis lebih baik di suhu ruang.' },
              { title: 'Cuci sebelum dikonsumsi', desc: 'Mencuci sebelum disimpan meningkatkan kelembaban dan mempercepat pembusukan.' },
              { title: 'Gunakan wadah berlubang', desc: 'Sirkulasi udara mencegah penumpukan uap air dan pertumbuhan jamur.' },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-white/10 rounded-xl p-3.5">
                <p className="font-semibold text-cream text-sm mb-1">{title}</p>
                <p className="text-cream/65 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Per-fruit tips */}
        <div className="space-y-6">
          {FEATURED_FRUITS.map((fruitId) => {
            const fruit = FRUITS_META[fruitId]
            const tips  = STORAGE_TIPS[fruitId]
            return (
              <div key={fruitId} className="card">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-green-pale flex items-center
                                  justify-center text-2xl">
                    {fruit.emoji}
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold text-green-deep">
                      {fruit.nameId}
                    </h2>
                    <p className="text-xs text-brown-muted">{fruit.description}</p>
                  </div>
                </div>
                <StorageTips tips={tips} />
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <p className="text-brown-muted text-sm mb-4">
            Ingin tahu kondisi bahan yang Anda miliki?
          </p>
          <a href="/detect" className="btn-primary">
            Scan Sekarang
          </a>
        </div>
      </div>
    </div>
  )
}
