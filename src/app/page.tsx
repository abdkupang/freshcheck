import Link from 'next/link'
import { ArrowRight, Camera, CheckCircle, Clock, Zap, Shield } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FreshCheck — Deteksi Kesegaran Buah & Sayur',
}

const FRUITS = [
  { emoji: '🍎', name: 'Apel',   conf: 96 },
  { emoji: '🍌', name: 'Pisang', conf: 94 },
  { emoji: '🍊', name: 'Jeruk',  conf: 93 },
  { emoji: '🍅', name: 'Tomat',  conf: 95 },
  { emoji: '🌶️', name: 'Cabai',  conf: 91 },
]

const FEATURES = [
  {
    icon: Zap,
    title: 'Inferensi Instan',
    desc: 'Hasil analisis dalam waktu kurang dari 1 detik berkat WebGL GPU acceleration.',
  },
  {
    icon: Shield,
    title: 'Privasi Terjaga',
    desc: 'Seluruh proses berjalan di perangkat Anda. Tidak ada gambar yang dikirim ke server.',
  },
  {
    icon: Clock,
    title: 'Estimasi Masa Simpan',
    desc: 'Dapatkan perkiraan berapa hari bahan masih layak berdasarkan kondisi aktualnya.',
  },
  {
    icon: CheckCircle,
    title: 'Rekomendasi Cerdas',
    desc: 'Saran spesifik untuk konsumsi dan penyimpanan berdasarkan status kesegaran.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
        {/* Background orbs */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full
                        bg-gradient-radial from-green-pale/40 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full
                        bg-gradient-radial from-amber-pale/30 to-transparent pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 w-full py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Text */}
            <div className="reveal">
              <div className="inline-flex items-center gap-2 bg-green-pale text-green-mid
                              px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider
                              uppercase mb-6 border border-green-light/30">
                <span className="w-1.5 h-1.5 rounded-full bg-green-fresh animate-pulse-dot" />
                Deteksi AI berbasis gambar
              </div>

              <h1 className="font-serif text-5xl md:text-6xl font-bold text-green-deep
                             leading-[1.08] mb-5">
                Kenali<br />
                <em className="italic text-green-fresh">Kesegaran</em><br />
                Setiap Bahan
              </h1>

              <p className="text-brown-muted text-lg leading-relaxed max-w-md mb-8">
                Upload foto buah atau sayur. FreshCheck menganalisis tingkat
                kesegaran secara instan menggunakan machine learning
                yang berjalan langsung di browser Anda.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link href="/detect" className="btn-primary text-base px-7 py-3.5 gap-2.5">
                  <Camera size={18} />
                  Coba Sekarang
                  <ArrowRight size={16} />
                </Link>
                <Link href="/about" className="btn-secondary text-base px-7 py-3.5">
                  Pelajari Model AI
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-8 text-sm text-brown-muted">
                {['Gratis', 'Tanpa daftar', 'Privasi aman'].map((label) => (
                  <span key={label} className="flex items-center gap-1.5">
                    <CheckCircle size={13} className="text-green-fresh" />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Floating scan card */}
            <div className="relative flex items-center justify-center h-[460px]">
              {/* Main card */}
              <div className="relative bg-white rounded-3xl p-6 w-72 shadow-scan
                              border border-green-fresh/10 -rotate-2 hover:rotate-0
                              transition-transform duration-500 z-10">
                {/* Image area */}
                <div className="relative h-44 bg-gradient-to-br from-green-pale to-amber-pale
                                rounded-2xl mb-4 overflow-hidden flex items-center justify-center">
                  <span className="text-5xl">🍎</span>
                  <div className="scan-line" />
                  <div className="viewfinder-corner tl" />
                  <div className="viewfinder-corner tr" />
                  <div className="viewfinder-corner bl" />
                  <div className="viewfinder-corner br" />
                </div>
                {/* Result */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-serif font-bold text-green-deep">Apel Merah</span>
                  <span className="badge-fresh">Segar</span>
                </div>
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-brown-muted mb-1">
                    <span>Confidence Score</span>
                    <span className="font-semibold text-green-deep">96%</span>
                  </div>
                  <div className="confidence-track">
                    <div className="confidence-fill-fresh" style={{ width: '96%' }} />
                  </div>
                </div>
                <div className="flex gap-1.5 flex-wrap">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-cream text-brown-muted border border-cream-darker">
                    Inferensi: 0.4 detik
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-cream text-brown-muted border border-cream-darker">
                    On-device ML
                  </span>
                </div>
              </div>

              {/* Floating chips */}
              <div className="absolute top-8 right-6 bg-white rounded-2xl p-3 shadow-card
                              border border-cream-darker animate-float">
                <div className="text-xs text-brown-muted">Akurasi Model</div>
                <div className="font-serif font-bold text-green-deep">94.7%</div>
              </div>
              <div className="absolute bottom-14 left-6 bg-white rounded-2xl p-3 shadow-card
                              border border-cream-darker animate-float [animation-delay:1.5s]">
                <div className="text-xs text-brown-muted">Estimasi Simpan</div>
                <div className="font-serif font-bold text-green-fresh">7-14 hari</div>
              </div>
              <div className="absolute top-36 left-0 bg-white rounded-2xl p-3 shadow-card
                              border border-cream-darker animate-float [animation-delay:0.8s]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#6DBF4A]" />
                  <span className="text-xs font-medium text-green-mid">Layak Konsumsi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <section className="bg-green-deep py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/10">
            {[
              { num: '5+',   label: 'Jenis buah & sayur'   },
              { num: '94%',  label: 'Akurasi deteksi'       },
              { num: '<1s',  label: 'Waktu inferensi'       },
              { num: '100%', label: 'Berjalan di browser'   },
            ].map(({ num, label }) => (
              <div key={label} className="text-center py-4 px-6">
                <div className="font-serif text-3xl font-bold text-cream mb-1">{num}</div>
                <div className="text-xs text-cream/50">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-tag justify-center mb-3">Cara Kerja</div>
            <h2 className="font-serif font-bold text-green-deep mb-3">
              Tiga langkah <em className="italic text-green-fresh">sederhana</em>
            </h2>
            <p className="text-brown-muted max-w-md mx-auto text-sm leading-relaxed">
              Tidak perlu akun, tidak perlu koneksi cloud setelah model dimuat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Upload atau Foto Langsung',
                desc: 'Ambil foto dari kamera realtime atau upload gambar dari galeri. Mendukung drag & drop.',
              },
              {
                num: '02',
                title: 'Analisis AI Instan',
                desc: 'Model TensorFlow.js menganalisis warna, tekstur, dan pola visual untuk mendeteksi kesegaran.',
              },
              {
                num: '03',
                title: 'Hasil & Rekomendasi',
                desc: 'Dapatkan confidence score, estimasi masa simpan, dan tips penyimpanan yang dipersonalisasi.',
              },
            ].map(({ num, title, desc }) => (
              <div key={num}
                className="relative bg-white rounded-3xl p-6 border border-cream-darker
                           hover:border-green-light hover:shadow-card transition-all duration-300
                           hover:-translate-y-1 group">
                <span className="absolute top-4 right-5 font-serif text-6xl font-bold
                                 text-green-pale pointer-events-none leading-none">
                  {num}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-green-pale flex items-center
                                justify-center mb-4">
                  <Camera size={20} className="text-green-fresh" />
                </div>
                <h3 className="font-serif font-bold text-green-deep mb-2">{title}</h3>
                <p className="text-brown-muted text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FRUITS GRID ──────────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-cream-dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="section-tag justify-center mb-3">Produk Didukung</div>
            <h2 className="font-serif font-bold text-green-deep">
              Buah & sayur <em className="italic text-green-fresh">terdaftar</em>
            </h2>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
            {FRUITS.map(({ emoji, name, conf }) => (
              <div
                key={name}
                className="bg-white rounded-2xl p-5 text-center border border-transparent
                           hover:border-green-light hover:shadow-card
                           transition-all duration-300 hover:-translate-y-1.5 cursor-default"
              >
                <span className="text-3xl block mb-2">{emoji}</span>
                <div className="font-serif font-semibold text-green-deep text-sm mb-1">{name}</div>
                <div className="text-xs text-brown-muted">{conf}% akurasi</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-tag mb-3">Fitur Utama</div>
              <h2 className="font-serif font-bold text-green-deep mb-3">
                Dirancang untuk <br />
                <em className="italic text-green-fresh">kemudahan nyata</em>
              </h2>
              <p className="text-brown-muted leading-relaxed mb-8 max-w-sm">
                Dari rumah tangga hingga UMKM makanan, FreshCheck menyediakan alat
                yang benar-benar berguna dalam keseharian.
              </p>
              <Link href="/detect" className="btn-primary">
                <Camera size={16} />
                Mulai Deteksi
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <div key={title}
                  className="p-4 rounded-2xl border border-cream-darker bg-white
                             hover:shadow-card hover:border-green-light
                             transition-all duration-200 hover:-translate-y-0.5">
                  <div className="w-10 h-10 rounded-xl bg-green-pale flex items-center
                                  justify-center mb-3">
                    <Icon size={18} className="text-green-fresh" />
                  </div>
                  <h3 className="font-serif font-bold text-green-deep text-sm mb-1.5">{title}</h3>
                  <p className="text-xs text-brown-muted leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-amber-pale">
        <div className="max-w-2xl mx-auto text-center">
          <div className="section-tag justify-center mb-4">Mulai Sekarang</div>
          <h2 className="font-serif font-bold text-green-deep mb-4">
            Jangan beli bahan yang sudah
            <em className="italic text-green-fresh"> tidak segar</em>
          </h2>
          <p className="text-brown-muted mb-8 leading-relaxed">
            FreshCheck membantu rumah tangga, pedagang kecil, dan UMKM memastikan
            kualitas pangan sebelum dikonsumsi atau dijual.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/detect" className="btn-primary px-8 py-3.5">
              <Camera size={16} />
              Mulai Scan Gratis
            </Link>
            <Link href="/tips" className="btn-secondary px-8 py-3.5">
              Lihat Tips Simpan
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
