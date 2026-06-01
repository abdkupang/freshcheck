import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { formatDistanceToNow, format } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import type { FreshnessStatus, ShelfLifeEstimate } from '@/types'

// Tailwind class merger
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format date to Indonesian locale
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return format(d, 'dd MMM yyyy, HH:mm', { locale: localeId })
}

// Format relative time (e.g. "3 menit lalu")
export function formatRelative(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return formatDistanceToNow(d, { addSuffix: true, locale: localeId })
}

// Format shelf life estimate
export function formatShelfLife(shelf: ShelfLifeEstimate): string {
  if (shelf.min === 0 && shelf.max === 0) return 'Tidak layak'
  if (shelf.min === shelf.max) {
    return `${shelf.min} ${shelf.unit === 'days' ? 'hari' : 'jam'}`
  }
  return `${shelf.min}–${shelf.max} ${shelf.unit === 'days' ? 'hari' : 'jam'}`
}

// Get status color classes
export function getStatusClasses(status: FreshnessStatus): {
  badge: string
  text: string
  bg: string
  border: string
  dot: string
  glow: string
} {
  switch (status) {
    case 'fresh':
      return {
        badge: 'badge-fresh',
        text: 'text-green-mid',
        bg: 'bg-green-pale',
        border: 'border-green-light',
        dot: 'bg-[#6DBF4A]',
        glow: 'shadow-glow-green',
      }
    case 'medium':
      return {
        badge: 'badge-medium',
        text: 'text-amber-fresh',
        bg: 'bg-amber-pale',
        border: 'border-amber-light',
        dot: 'bg-[#F5B731]',
        glow: 'shadow-glow-amber',
      }
    case 'spoiled':
      return {
        badge: 'badge-spoiled',
        text: 'text-red-700',
        bg: 'bg-red-50',
        border: 'border-red-200',
        dot: 'bg-[#E55151]',
        glow: 'shadow-glow-red',
      }
  }
}

// Format confidence percentage
export function formatConfidence(val: number): string {
  return `${val}%`
}

// Format processing time
export function formatProcessingTime(ms: number): string {
  if (ms < 1000) return `${ms}ms`
  return `${(ms / 1000).toFixed(1)}s`
}

// Generate download filename
export function generateFilename(fruitName: string, status: FreshnessStatus): string {
  const date = format(new Date(), 'yyyyMMdd-HHmmss')
  return `freshcheck-${fruitName.toLowerCase()}-${status}-${date}`
}

// Compress image for storage (reduces data URL size)
export async function compressImage(
  dataUrl: string,
  maxWidth = 640,
  quality = 0.75
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const scale = Math.min(1, maxWidth / img.width)
      canvas.width = img.width * scale
      canvas.height = img.height * scale
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      resolve(canvas.toDataURL('image/jpeg', quality))
    }
    img.src = dataUrl
  })
}

// Rate limiting — simple in-memory counter
const rateLimitMap = new Map<string, number[]>()

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now()
  const timestamps = rateLimitMap.get(key) ?? []
  const valid = timestamps.filter((t) => now - t < windowMs)
  if (valid.length >= maxRequests) return false
  valid.push(now)
  rateLimitMap.set(key, valid)
  return true
}

// XSS sanitizer for user-facing strings
export function sanitize(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
