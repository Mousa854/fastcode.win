'use client';

import { memo, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface AuroraTextProps {
  children: ReactNode
  className?: string
  /** Colors woven into the animated gradient. */
  colors?: string[]
  speed?: number
}

export const AuroraText = memo(function AuroraText({
  children,
  className,
  colors = ['#a855f7', '#c084fc', '#22d3ee', '#a855f7'],
  speed = 1,
}: AuroraTextProps) {
  const gradientStyle = {
    backgroundImage: `linear-gradient(135deg, ${colors.join(', ')}, ${colors[0]})`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animationDuration: `${10 / speed}s`,
  } as CSSProperties

  return (
    <span className={cn('relative inline-block', className)}>
      <span className="sr-only">{children}</span>
      <span
        aria-hidden="true"
        className="animate-aurora relative bg-clip-text text-transparent [background-size:200%_auto]"
        style={gradientStyle}
      >
        {children}
      </span>
    </span>
  )
})
