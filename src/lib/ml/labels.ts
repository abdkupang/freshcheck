import type { FruitMeta, FruitType, FreshnessLabel, StorageTip, ShelfLifeEstimate } from '@/types'

// ================================
// CLASS LABELS
// Format: {status}_{fruit}
// Maps model output index → label
// ================================
export const MODEL_LABELS: FreshnessLabel[] = [
  { fruit: 'apple',      status: 'fresh',   label: 'freshapples' },
  { fruit: 'banana',     status: 'fresh',   label: 'freshbanana' },
  { fruit: 'chili',      status: 'fresh',   label: 'freshchillies' },
  { fruit: 'orange',     status: 'fresh',   label: 'freshoranges' },
  { fruit: 'tomato',     status: 'fresh',   label: 'freshtomato' },
  { fruit: 'apple',      status: 'spoiled', label: 'rottenapples' },
  { fruit: 'banana',     status: 'spoiled', label: 'rottenbanana' },
  { fruit: 'chili',      status: 'spoiled', label: 'rottenchillies' },
  { fruit: 'orange',     status: 'spoiled', label: 'rottenoranges' },
  { fruit: 'tomato',     status: 'spoiled', label: 'rottentomato' },
]

// ================================
// FRUIT METADATA
// ================================
export const FRUITS_META: Record<FruitType, FruitMeta> = {
  apple: {
    id: 'apple',
    name: 'Apple',
    nameId: 'Apel',
    emoji: '🍎',
    color: 'bg-red-50',
    description: 'Apel kaya vitamin C dan serat, cocok sebagai camilan sehat.',
  },
  banana: {
    id: 'banana',
    name: 'Banana',
    nameId: 'Pisang',
    emoji: '🍌',
    color: 'bg-yellow-50',
    description: 'Pisang sumber potasium dan energi cepat yang baik.',
  },
  orange: {
    id: 'orange',
    name: 'Orange',
    nameId: 'Jeruk',
    emoji: '🍊',
    color: 'bg-orange-50',
    description: 'Jeruk mengandung vitamin C tinggi dan antioksidan.',
  },
  tomato: {
    id: 'tomato',
    name: 'Tomato',
    nameId: 'Tomat',
    emoji: '🍅',
    color: 'bg-red-50',
    description: 'Tomat kaya likopen dan vitamin A untuk kesehatan mata.',
  },
  chili: {
    id: 'chili',
    name: 'Chili',
    nameId: 'Cabai',
    emoji: '🌶️',
    color: 'bg-red-50',
    description: 'Cabai mengandung capsaicin dengan manfaat metabolisme.',
  },
  mango: {
    id: 'mango',
    name: 'Mango',
    nameId: 'Mangga',
    emoji: '🥭',
    color: 'bg-amber-50',
    description: 'Mangga kaya vitamin A dan C dengan rasa manis alami.',
  },
  grapes: {
    id: 'grapes',
    name: 'Grapes',
    nameId: 'Anggur',
    emoji: '🍇',
    color: 'bg-purple-50',
    description: 'Anggur mengandung resveratrol untuk kesehatan jantung.',
  },
  strawberry: {
    id: 'strawberry',
    name: 'Strawberry',
    nameId: 'Stroberi',
    emoji: '🍓',
    color: 'bg-red-50',
    description: 'Stroberi kaya antioksidan dan vitamin C.',
  },
  unknown: {
    id: 'unknown',
    name: 'Unknown',
    nameId: 'Tidak Dikenal',
    emoji: '❓',
    color: 'bg-gray-50',
    description: 'Buah atau sayur tidak teridentifikasi.',
  },
}

// ================================
// SHELF LIFE ESTIMATES (days)
// ================================
export const SHELF_LIFE: Record<FruitType, Record<'fresh' | 'medium' | 'spoiled', ShelfLifeEstimate>> = {
  apple: {
    fresh:   { min: 7,  max: 14, unit: 'days' },
    medium:  { min: 2,  max: 4,  unit: 'days' },
    spoiled: { min: 0,  max: 0,  unit: 'days' },
  },
  banana: {
    fresh:   { min: 3,  max: 6,  unit: 'days' },
    medium:  { min: 1,  max: 2,  unit: 'days' },
    spoiled: { min: 0,  max: 0,  unit: 'days' },
  },
  orange: {
    fresh:   { min: 7,  max: 21, unit: 'days' },
    medium:  { min: 2,  max: 5,  unit: 'days' },
    spoiled: { min: 0,  max: 0,  unit: 'days' },
  },
  tomato: {
    fresh:   { min: 5,  max: 10, unit: 'days' },
    medium:  { min: 1,  max: 3,  unit: 'days' },
    spoiled: { min: 0,  max: 0,  unit: 'days' },
  },
  chili: {
    fresh:   { min: 7,  max: 14, unit: 'days' },
    medium:  { min: 2,  max: 4,  unit: 'days' },
    spoiled: { min: 0,  max: 0,  unit: 'days' },
  },
  mango: {
    fresh:   { min: 3,  max: 7,  unit: 'days' },
    medium:  { min: 1,  max: 2,  unit: 'days' },
    spoiled: { min: 0,  max: 0,  unit: 'days' },
  },
  grapes: {
    fresh:   { min: 5,  max: 10, unit: 'days' },
    medium:  { min: 1,  max: 3,  unit: 'days' },
    spoiled: { min: 0,  max: 0,  unit: 'days' },
  },
  strawberry: {
    fresh:   { min: 3,  max: 5,  unit: 'days' },
    medium:  { min: 12, max: 24, unit: 'hours' },
    spoiled: { min: 0,  max: 0,  unit: 'days' },
  },
  unknown: {
    fresh:   { min: 3,  max: 7,  unit: 'days' },
    medium:  { min: 1,  max: 2,  unit: 'days' },
    spoiled: { min: 0,  max: 0,  unit: 'days' },
  },
}

// ================================
// STORAGE TIPS PER FRUIT
// ================================
export const STORAGE_TIPS: Record<FruitType, StorageTip[]> = {
  apple: [
    {
      id: 'apple-1',
      icon: 'Thermometer',
      title: 'Simpan di Lemari Es',
      description: 'Apel bertahan lebih lama di suhu 1–4°C. Jauhkan dari buah lain agar tidak cepat matang.',
      priority: 'high',
    },
    {
      id: 'apple-2',
      icon: 'Wind',
      title: 'Hindari Paparan Etilen',
      description: 'Pisahkan apel dari pisang atau alpukat karena gas etilen mempercepat pematangan.',
      priority: 'medium',
    },
    {
      id: 'apple-3',
      icon: 'Package',
      title: 'Jangan Cuci Sebelum Simpan',
      description: 'Cuci apel hanya sebelum dikonsumsi untuk mencegah kelembaban berlebih.',
      priority: 'low',
    },
  ],
  banana: [
    {
      id: 'banana-1',
      icon: 'Sun',
      title: 'Suhu Ruang Ideal',
      description: 'Pisang paling baik disimpan di suhu 13–15°C. Hindari kulkas karena kulit menghitam.',
      priority: 'high',
    },
    {
      id: 'banana-2',
      icon: 'Link',
      title: 'Bungkus Ujung Tangkai',
      description: 'Bungkus pangkal tandan pisang dengan plastik wrap untuk memperlambat pelepasan gas etilen.',
      priority: 'medium',
    },
    {
      id: 'banana-3',
      icon: 'Snowflake',
      title: 'Bekukan untuk Jangka Panjang',
      description: 'Kupas dan bekukan pisang matang. Tahan hingga 3 bulan dan cocok untuk smoothie.',
      priority: 'low',
    },
  ],
  orange: [
    {
      id: 'orange-1',
      icon: 'Thermometer',
      title: 'Kulkas atau Suhu Dingin',
      description: 'Jeruk bertahan 2–3 minggu di kulkas pada suhu 4–8°C.',
      priority: 'high',
    },
    {
      id: 'orange-2',
      icon: 'Droplets',
      title: 'Jaga Kelembaban',
      description: 'Simpan dalam kantung plastik berlubang untuk menjaga kelembaban tanpa kondensasi.',
      priority: 'medium',
    },
    {
      id: 'orange-3',
      icon: 'Eye',
      title: 'Periksa Rutin',
      description: 'Pisahkan jeruk yang sudah ada bercak atau lembek agar tidak menular ke yang lain.',
      priority: 'low',
    },
  ],
  tomato: [
    {
      id: 'tomato-1',
      icon: 'Sun',
      title: 'Jangan Masukkan Kulkas',
      description: 'Tomat segar disimpan di suhu ruang. Kulkas merusak tekstur dan rasa alami tomat.',
      priority: 'high',
    },
    {
      id: 'tomato-2',
      icon: 'ArrowDown',
      title: 'Posisi Tangkai ke Atas',
      description: 'Simpan tomat dengan posisi tangkai di atas untuk menjaga kesegaran lebih lama.',
      priority: 'medium',
    },
    {
      id: 'tomato-3',
      icon: 'Wind',
      title: 'Sirkulasi Udara Cukup',
      description: 'Letakkan di tempat dengan sirkulasi udara baik, jangan ditumpuk.',
      priority: 'low',
    },
  ],
  chili: [
    {
      id: 'chili-1',
      icon: 'Thermometer',
      title: 'Simpan di Kulkas',
      description: 'Cabai segar tahan 1–2 minggu di kulkas dalam kantung plastik atau wadah tertutup.',
      priority: 'high',
    },
    {
      id: 'chili-2',
      icon: 'Droplets',
      title: 'Pastikan Kering Sebelum Simpan',
      description: 'Jangan mencuci cabai sebelum disimpan. Kelembaban mempercepat pembusukan.',
      priority: 'medium',
    },
    {
      id: 'chili-3',
      icon: 'Zap',
      title: 'Bisa Dibekukan',
      description: 'Cabai bisa dibekukan utuh atau diiris. Tahan hingga 6 bulan tanpa kehilangan kepedasan.',
      priority: 'low',
    },
  ],
  mango: [
    {
      id: 'mango-1',
      icon: 'Sun',
      title: 'Matangkan di Suhu Ruang',
      description: 'Mangga yang belum matang diletakkan di suhu ruang. Setelah matang, pindah ke kulkas.',
      priority: 'high',
    },
    {
      id: 'mango-2',
      icon: 'Thermometer',
      title: 'Kulkas untuk Mangga Matang',
      description: 'Mangga matang tahan 5–7 hari di kulkas.',
      priority: 'medium',
    },
  ],
  grapes: [
    {
      id: 'grapes-1',
      icon: 'Thermometer',
      title: 'Selalu di Kulkas',
      description: 'Anggur wajib disimpan di kulkas pada suhu 0–2°C dalam wadah berlubang.',
      priority: 'high',
    },
    {
      id: 'grapes-2',
      icon: 'Droplets',
      title: 'Cuci Sebelum Makan',
      description: 'Cuci anggur sesaat sebelum dikonsumsi. Kelembaban sisa cucian mempercepat busuk.',
      priority: 'medium',
    },
  ],
  strawberry: [
    {
      id: 'strawberry-1',
      icon: 'Thermometer',
      title: 'Langsung ke Kulkas',
      description: 'Stroberi sangat mudah busuk. Langsung simpan di kulkas tanpa dicuci.',
      priority: 'high',
    },
    {
      id: 'strawberry-2',
      icon: 'Package',
      title: 'Lapisi Wadah dengan Kertas',
      description: 'Lapisi wadah dengan kertas tisu untuk menyerap kelembaban berlebih.',
      priority: 'medium',
    },
  ],
  unknown: [
    {
      id: 'unknown-1',
      icon: 'Info',
      title: 'Simpan di Tempat Sejuk',
      description: 'Simpan di tempat sejuk dan kering, jauh dari sinar matahari langsung.',
      priority: 'medium',
    },
  ],
}
