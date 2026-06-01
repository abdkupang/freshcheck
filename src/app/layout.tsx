import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'FreshCheck — Deteksi Kesegaran Buah & Sayur',
    template: '%s | FreshCheck',
  },
  description:
    'Deteksi tingkat kesegaran buah dan sayur secara instan menggunakan machine learning. Upload gambar, dapatkan hasil dalam hitungan detik. Berjalan langsung di browser.',
  keywords: [
    'freshcheck',
    'deteksi kesegaran buah',
    'AI cek buah busuk',
    'machine learning buah sayur',
    'tensorflow browser',
    'food freshness detection',
  ],
  authors: [{ name: 'FreshCheck Team' }],
  openGraph: {
    title: 'FreshCheck — Deteksi Kesegaran Buah & Sayur',
    description:
      'Deteksi tingkat kesegaran buah dan sayur secara instan menggunakan machine learning berbasis browser.',
    type: 'website',
    locale: 'id_ID',
  },
  themeColor: '#1E3A0F',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-cream flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 page-enter">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
