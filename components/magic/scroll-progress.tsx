'use client';

import type { HTMLAttributes, Ref } from 'react'
import { motion, useScroll, type MotionProps } from 'motion/react'
import { cn } from '@/lib/utils'

interface ScrollProgressProps
  extends Omit<HTMLAttributes<HTMLElement>, keyof MotionProps> {
  ref?: Ref<HTMLDivElement>
}

export function ScrollProgress({ className, ref, ...props }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-right bg-linear-to-l from-purple-500 via-fuchsia-400 to-cyan-400',
        className,
      )}
      style={{ scaleX: scrollYProgress }}
      {...props}
    />
  )
}
