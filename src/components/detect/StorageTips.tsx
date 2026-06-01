'use client'

import {
  Thermometer, Wind, Package, Sun, Link, Snowflake,
  Droplets, Eye, ArrowDown, Zap, Info,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { StorageTip } from '@/types'

const ICON_MAP: Record<string, React.ElementType> = {
  Thermometer, Wind, Package, Sun, Link, Snowflake,
  Droplets, Eye, ArrowDown, Zap, Info,
}

const PRIORITY_STYLE = {
  high:   'bg-red-50 border-red-200',
  medium: 'bg-amber-pale border-amber-light',
  low:    'bg-cream border-cream-darker',
}

interface StorageTipsProps {
  tips: StorageTip[]
}

export default function StorageTips({ tips }: StorageTipsProps) {
  return (
    <div className="space-y-2.5">
      {tips.map((tip) => {
        const Icon = ICON_MAP[tip.icon] ?? Info
        return (
          <div
            key={tip.id}
            className={cn(
              'flex gap-3 p-3.5 rounded-xl border',
              PRIORITY_STYLE[tip.priority]
            )}
          >
            <div className="w-8 h-8 rounded-lg bg-white flex items-center
                            justify-center flex-shrink-0 mt-0.5">
              <Icon size={15} className="text-green-fresh" />
            </div>
            <div>
              <p className="text-sm font-semibold text-green-deep mb-0.5">
                {tip.title}
              </p>
              <p className="text-xs text-brown-muted leading-relaxed">
                {tip.description}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
