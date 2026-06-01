import { Brain, Database, Cpu, GitBranch, BarChart2, Shield } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Tentang Model AI' }

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-4xl mx-auto px-4 py-12">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-tag justify-center mb-3">
            <Brain size={12} />
            Dokumentasi Model
          </div>
          <h1 className="font-serif text-4xl font-bold text-green-deep mb-3">
            Tentang <em className="italic text-green-fresh">Model AI</em>
          </h1>
          <p className="text-brown-muted max-w-lg mx-auto leading-relaxed">
            FreshCheck menggunakan model deep learning berbasis MobileNetV2 yang
            dilatih pada dataset publik Kaggle untuk mendeteksi kesegaran buah dan sayur.
          </p>
        </div>

        {/* Model overview cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {[
            { icon: Brain,    label: 'Arsitektur',   value: 'MobileNetV2'         },
            { icon: Database, label: 'Framework',    value: 'TensorFlow.js'        },
            { icon: Cpu,      label: 'Inferensi',    value: 'WebGL GPU'            },
            { icon: BarChart2,label: 'Akurasi',      value: '~94.7%'               },
            { icon: GitBranch,label: 'Kelas',        value: '10 kelas'             },
            { icon: Shield,   label: 'Privasi',      value: 'On-device 100%'       },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="card text-center py-5">
              <div className="w-10 h-10 rounded-xl bg-green-pale flex items-center
                              justify-center mx-auto mb-3">
                <Icon size={18} className="text-green-fresh" />
              </div>
              <div className="font-serif font-bold text-green-deep mb-0.5">{value}</div>
              <div className="text-xs text-brown-muted">{label}</div>
            </div>
          ))}
        </div>

        {/* Sections */}
        <div className="space-y-8">
          <Section title="Dataset">
            <p className="text-brown-muted leading-relaxed mb-4">
              Model dilatih menggunakan dataset publik dari Kaggle:
              <strong className="text-green-deep"> Fresh and Stale Images of Fruits and Vegetables</strong>.
              Dataset ini berisi lebih dari 13.000 gambar buah dan sayur dalam dua kondisi
              — segar dan busuk — yang dikurasi dari berbagai sumber.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Total gambar',    value: '13.599 gambar'  },
                { label: 'Split training',  value: '80/20 train/val' },
                { label: 'Resolusi input',  value: '224×224 px'      },
                { label: 'Kelas buah',      value: '5 jenis buah'    },
              ].map(({ label, value }) => (
                <div key={label} className="bg-cream-dark rounded-xl p-3">
                  <div className="text-xs text-brown-muted mb-0.5">{label}</div>
                  <div className="font-semibold text-green-deep text-sm">{value}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Arsitektur Model">
            <p className="text-brown-muted leading-relaxed mb-4">
              FreshCheck menggunakan <strong className="text-green-deep">MobileNetV2</strong> sebagai
              feature extractor dengan teknik transfer learning dari ImageNet.
              Layer klasifikasi ditambahkan di atas backbone untuk 10 kelas output
              (5 buah × 2 kondisi: segar dan busuk).
            </p>
            <div className="bg-green-deep rounded-2xl p-5 font-mono text-xs text-green-light space-y-1.5">
              <p><span className="text-cream/50">// Model architecture</span></p>
              <p>MobileNetV2 (frozen) — ImageNet pretrained</p>
              <p>GlobalAveragePooling2D</p>
              <p>Dropout(0.3)</p>
              <p>Dense(128, relu)</p>
              <p>Dense(10, softmax) <span className="text-cream/40">// 10 class output</span></p>
            </div>
          </Section>

          <Section title="Training Method">
            <div className="space-y-3">
              {[
                { step: '1', title: 'Preprocessing', desc: 'Resize 224×224, normalisasi ke [-1,1], augmentasi (flip, rotate, brightness).' },
                { step: '2', title: 'Transfer Learning', desc: 'Fine-tune MobileNetV2 yang sudah dilatih pada ImageNet. Layer awal di-freeze.' },
                { step: '3', title: 'Training', desc: 'Adam optimizer, lr=0.001, 30 epoch, early stopping patience=5.' },
                { step: '4', title: 'Quantization', desc: 'Model dikuantisasi ke int8 untuk memperkecil ukuran dan mempercepat inferensi.' },
                { step: '5', title: 'Export', desc: 'Konversi ke TensorFlow.js LayersModel dengan tfjs-converter.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-4 p-4 bg-green-pale/40 rounded-xl">
                  <div className="w-7 h-7 rounded-lg bg-green-fresh text-cream text-xs
                                  font-bold flex items-center justify-center flex-shrink-0">
                    {step}
                  </div>
                  <div>
                    <p className="font-semibold text-green-deep text-sm mb-0.5">{title}</p>
                    <p className="text-brown-muted text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Kelas yang Didukung">
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'fresh_apple',      id: 'Apel Segar',       emoji: '🍎' },
                { label: 'fresh_banana',     id: 'Pisang Segar',     emoji: '🍌' },
                { label: 'fresh_orange',     id: 'Jeruk Segar',      emoji: '🍊' },
                { label: 'fresh_tomato',     id: 'Tomat Segar',      emoji: '🍅' },
                { label: 'fresh_chili',      id: 'Cabai Segar',      emoji: '🌶️' },
                { label: 'rotten_apple',     id: 'Apel Busuk',       emoji: '🍎' },
                { label: 'rotten_banana',    id: 'Pisang Busuk',     emoji: '🍌' },
                { label: 'rotten_orange',    id: 'Jeruk Busuk',      emoji: '🍊' },
                { label: 'rotten_tomato',    id: 'Tomat Busuk',      emoji: '🍅' },
                { label: 'rotten_chili',     id: 'Cabai Busuk',      emoji: '🌶️' },
              ].map(({ label, id, emoji }) => (
                <div key={label}
                  className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl
                             border border-cream-darker text-sm">
                  <span>{emoji}</span>
                  <span className="text-green-deep font-medium">{id}</span>
                  <span className="ml-auto font-mono text-xs text-brown-muted">{label}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Sumber Daya & Referensi">
            <div className="space-y-2">
              {[
                {
                  title: 'Dataset Kaggle — Fresh and Stale Fruits',
                  url: 'https://www.kaggle.com/datasets/swoyam2609/fresh-and-stale-images-of-fruits-and-vegetables',
                },
                {
                  title: 'TensorFlow.js Documentation',
                  url: 'https://www.tensorflow.org/js',
                },
                {
                  title: 'MobileNetV2 Paper (Sandler et al., 2018)',
                  url: 'https://arxiv.org/abs/1801.04381',
                },
                {
                  title: 'Fruits-360 Dataset',
                  url: 'https://github.com/Horea94/Fruit-Images-Dataset',
                },
              ].map(({ title, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl bg-white border border-cream-darker
                             text-sm text-green-deep hover:border-green-light hover:bg-green-pale/30
                             transition-all group"
                >
                  <span className="flex-1">{title}</span>
                  <span className="text-brown-muted group-hover:text-green-fresh text-xs">
                    Buka
                  </span>
                </a>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card">
      <h2 className="font-serif text-xl font-bold text-green-deep mb-4 pb-3
                     border-b border-cream-dark">
        {title}
      </h2>
      {children}
    </div>
  )
}
