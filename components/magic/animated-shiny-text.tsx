'use client';

import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface AnimatedShinyTextProps extends ComponentPropsWithoutRef<'span'> {
  shimmerWidth?: number
  children: ReactNode
}

export function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 100,
  ...props
}: AnimatedShinyTextProps) {
  return (
    <span
      style={{ '--shiny-width': `${shimmerWidth}px` } as CSSProperties}
      className={cn(
        'mx-auto max-w-md text-white/70',
        // Shine effect
        'animate-shiny-text bg-clip-text bg-no-repeat [background-size:var(--shiny-width)_100%] [background-position:0_0] [transition:background-position_1s_cubic-bezier(.6,.6,0,1)_infinite]',
        // Shine gradient
        'bg-linear-to-r from-transparent via-white/80 via-50% to-transparent',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
