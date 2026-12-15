'use client';

import { useEffect, useId, useRef, useState, type SVGProps } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

interface DotPatternProps extends SVGProps<SVGSVGElement> {
  width?: number
  height?: number
  x?: number
  y?: number
  cx?: number
  cy?: number
  cr?: number
  className?: string
  glow?: boolean
  [key: string]: unknown
}

/**
 * Animated dot grid background. Dots take their color from `currentColor`.
 */
export function DotPattern({
  width = 16,
  height = 16,
  x = 0,
  y = 0,
  cx = 1,
  cy = 1,
  cr = 1,
  className,
  glow = false,
  ...props
}: DotPatternProps) {
  const id = useId()
  const shouldReduceMotion = useReducedMotion()
  const containerRef = useRef<SVGSVGElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width: w, height: h } = containerRef.current.getBoundingClientRect()
        setDimensions({ width: w, height: h })
      }
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  const cols = Math.ceil(dimensions.width / width)
  const rows = Math.ceil(dimensions.height / height)

  const dots = Array.from({ length: cols * rows }, (_, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    const pseudoRand1 = ((i * 9301 + 49297) % 233280) / 233280
    const pseudoRand2 = ((i * 49297 + 9301) % 233280) / 233280
    return {
      x: col * width + cx + x,
      y: row * height + cy + y,
      delay: pseudoRand1 * 5,
      duration: pseudoRand2 * 3 + 2,
    }
  })

  return (
    <svg
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full text-neutral-400/80',
        className,
      )}
      {...props}
    >
      <defs>
        <radialGradient id={`${id}-gradient`}>
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      {dots.map((dot) => {
        const key = `${dot.x}-${dot.y}`

        // النقاط الثابتة لا تحتاج Motion؛ استخدم عنصر SVG خفيف.
        if (!glow) {
          return (
            <circle
              key={key}
              cx={dot.x}
              cy={dot.y}
              r={cr}
              fill="currentColor"
            />
          )
        }

        return (
          <motion.circle
            key={key}
            cx={dot.x}
            cy={dot.y}
            r={cr}
            fill={`url(#${id}-gradient)`}
            initial={
              shouldReduceMotion ? undefined : { opacity: 0.4, scale: 1 }
            }
            animate={
              shouldReduceMotion
                ? undefined
                : { opacity: [0.4, 1, 0.4], scale: [1, 1.5, 1] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: dot.duration,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    delay: dot.delay,
                    ease: 'easeInOut',
                  }
            }
          />
        )
      })}
    </svg>
  )
}
