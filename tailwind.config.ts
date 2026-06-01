import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF7F0',
          dark: '#F2EDE0',
          darker: '#E8E0CC',
        },
        green: {
          deep: '#1E3A0F',
          mid: '#2D5A16',
          fresh: '#4A8C28',
          light: '#A8CC7A',
          pale: '#DFF0C8',
        },
        amber: {
          fresh: '#D4831A',
          light: '#F2C06E',
          pale: '#FDF3DC',
        },
        terra: '#8B3A1A',
        brown: {
          DEFAULT: '#3D2008',
          muted: '#7A6E5F',
        },
        // Status colors
        status: {
          fresh: '#4A8C28',
          medium: '#D4831A',
          spoiled: '#C0392B',
          'fresh-bg': '#DFF0C8',
          'medium-bg': '#FDF3DC',
          'spoiled-bg': '#FDECEA',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'scan-line': 'scanLine 2s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease forwards',
        'slide-in-right': 'slideInRight 0.4s ease forwards',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scanLine: {
          '0%': { top: '0', opacity: '0' },
          '20%': { opacity: '1' },
          '80%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
        pulseDot: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.5)', opacity: '0.6' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(30,58,15,0.08)',
        'card-hover': '0 16px 48px rgba(30,58,15,0.14)',
        'scan': '0 24px 64px rgba(30,58,15,0.12)',
        'glow-green': '0 0 24px rgba(74,140,40,0.25)',
        'glow-amber': '0 0 24px rgba(212,131,26,0.25)',
        'glow-red': '0 0 24px rgba(192,57,43,0.25)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config
