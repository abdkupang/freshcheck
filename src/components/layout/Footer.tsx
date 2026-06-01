import Link from 'next/link'
import { Leaf, Github, Database, Brain } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-green-deep text-cream">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-green-pale/20 flex items-center justify-center">
                <Leaf size={16} className="text-green-light" />
              </div>
              <span className="font-serif font-bold text-lg">
                Fresh<span className="text-green-light">Check</span>
              </span>
            </div>
            <p className="text-cream/55 text-sm leading-relaxed max-w-xs">
              Deteksi kesegaran buah dan sayur secara instan menggunakan machine learning
              yang berjalan sepenuhnya di browser Anda.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-medium text-cream/80 text-xs tracking-widest uppercase mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: '/detect',  label: 'Deteksi' },
                { href: '/history', label: 'Riwayat Scan' },
                { href: '/tips',    label: 'Tips Penyimpanan' },
                { href: '/about',   label: 'Tentang Model AI' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cream/50 hover:text-cream transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-medium text-cream/80 text-xs tracking-widest uppercase mb-4">
              Sumber Daya
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  <Github size={13} />
                  Source Code
                </a>
              </li>
              <li>
                <a
                  href="https://www.kaggle.com/datasets/swoyam2609/fresh-and-stale-images-of-fruits-and-vegetables"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  <Database size={13} />
                  Dataset Kaggle
                </a>
              </li>
              <li>
                <a
                  href="https://www.tensorflow.org/js"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  <Brain size={13} />
                  TensorFlow.js
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center
                        justify-between gap-4">
          <p className="text-xs text-cream/35">
            &copy; {new Date().getFullYear()} FreshCheck. Dibuat untuk keperluan portfolio & edukasi AI.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-cream/35">
              Model: MobileNetV2 + TensorFlow.js
            </span>
            <span className="w-1 h-1 rounded-full bg-cream/25" />
            <span className="text-xs text-cream/35">
              Dataset: Kaggle Fruits Freshness
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
