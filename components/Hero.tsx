'use client';

import React from 'react';
import {
  ArrowLeft,
  Sparkles,
  Code2,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedGridPattern } from '@/components/magic/animated-grid-pattern';
import { Meteors } from '@/components/magic/meteors';
import { Marquee } from '@/components/magic/marquee';
import { BorderBeam } from '@/components/magic/border-beam';
import { HeroSkeleton } from '@/components/SectionSkeletons';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
  isLoading?: boolean;
}

const TECH_STACK = [
  'Next.js 15',
  'React 19',
  'TypeScript',
  'Tailwind CSS',
  'Gemini 2.5',
  'OpenAI',
  'Stripe',
  'Vercel',
];

export default function Hero({ onExploreClick, onContactClick, isLoading = false }: HeroProps) {
  if (isLoading) {
    return <HeroSkeleton />;
  }

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[90vh] flex-col justify-start sm:justify-center overflow-hidden pb-14 pt-28 sm:pt-36 lg:pt-40 scroll-mt-24 sm:scroll-mt-28 lg:scroll-mt-32"
    >
      {/* الخلفية: شبكة متحركة + شهب + توهجات */}
      <AnimatedGridPattern
        numSquares={34}
        maxOpacity={0.25}
        duration={3}
        repeatDelay={1}
        className="fill-purple-500/[0.08] stroke-white/[0.06] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_35%,transparent_100%)]"
      />
      <Meteors number={12} className="bg-purple-300/70" />

      <div className="hero-glow-top pointer-events-none absolute -top-32 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-purple-700/10 blur-[140px]" />
      <div className="hero-glow-right pointer-events-none absolute -right-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="hero-glow-left pointer-events-none absolute -left-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          {/* العمود النصي */}
          <div className="space-y-7 text-center">
            <motion.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="group relative inline-flex max-w-full flex-wrap items-center justify-center gap-2.5 overflow-hidden rounded-full border border-purple-500/50 bg-gradient-to-l from-purple-950/95 via-[#0A0A0E] to-cyan-950/95 px-5 py-2.5 shadow-2xl shadow-purple-950/60 backdrop-blur-2xl transition-all hover:border-purple-400 hover:shadow-cyan-500/25"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 animate-shiny-text bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.45),transparent)] bg-[length:200%_100%] [--shiny-width:140px]"
              />
              <Sparkles className="relative z-10 size-4 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
              <span className="relative z-10 font-kufi text-xs sm:text-sm font-extrabold text-cyan-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                Fast-Code
              </span>
              <span className="relative z-10 text-xs sm:text-sm font-black text-[#FFFFFF]" aria-hidden="true">
                ·
              </span>
              <span className="relative z-10 font-cairo text-xs sm:text-sm font-bold text-[#FFFFFF] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                حيث تلتقي السرعة والجمال
              </span>
              <span className="relative z-10 text-xs sm:text-sm font-black text-[#FFFFFF]" aria-hidden="true">
                ·
              </span>
              <span className="relative z-10 font-cairo text-xs sm:text-sm font-bold text-fuchsia-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                مشاريع متكاملة وذكية
              </span>
              <BorderBeam size={80} duration={4} colorFrom="#c084fc" colorTo="#22d3ee" borderWidth={2} />
            </motion.div>

            <motion.h1
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-balance font-kufi text-3xl font-black leading-[1.35] tracking-tight text-white sm:text-4xl sm:leading-[1.3] lg:text-[2.85rem] xl:text-[3.25rem]"
            >
              نبني مواقع ويب{' '}
              <span className="bg-gradient-to-l from-cyan-300 via-purple-300 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(34,211,238,0.3)]">
                ذكية
              </span>{' '}
              وتطبيقات{' '}
              <span className="bg-gradient-to-l from-cyan-300 via-purple-300 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(168,85,247,0.3)]">
                متكاملة
              </span>{' '}
              بأحدث التقنيات
            </motion.h1>

            <motion.p
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
              className="mx-auto max-w-xl text-balance font-cairo text-sm font-medium leading-relaxed text-[#FFFFFF] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] sm:text-base"
            >
              نطوّر منصات ويب فائقة السرعة، تلبي أعلى معايير الأداء وتمنح
              عملاءك تجربة استخدام استثنائية من اليوم الأول.
            </motion.p>

            <motion.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <button
                onClick={onExploreClick}
                className="group relative inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-l from-purple-600 via-fuchsia-600 to-cyan-500 px-6 font-kufi text-sm font-bold text-white shadow-lg shadow-purple-900/30 transition-transform hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-shiny-text bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.28),transparent)] bg-[length:200%_100%] [--shiny-width:140px]"
                />
                <span className="relative">استكشف التصاميم والمشاريع</span>
                <ArrowLeft className="relative size-4 transition-transform group-hover:-translate-x-0.5" />
                <BorderBeam size={70} duration={5} colorFrom="#a855f7" colorTo="#22d3ee" />
              </button>

              <button
                onClick={onContactClick}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 font-kufi text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.06] sm:w-auto"
              >
                تواصل معي
              </button>
            </motion.div>

            <div
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-semibold text-[#FFFFFF]"
            >
              <span className="flex items-center gap-1.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                <Zap className="size-4 text-cyan-400" />
                سرعة فائقة (Score 98+)
              </span>
              <span className="flex items-center gap-1.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                <Code2 className="size-4 text-purple-400" />
                كود نظيف بهيكلية Next.js الحديثة
              </span>
              <span className="flex items-center gap-1.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                <Sparkles className="size-4 text-amber-400" />
                دمج ذكي لنماذج AI التوليدية
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* شريط التقنيات المتحرك */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative mt-10 sm:mt-12 overflow-hidden border-y border-white/[0.08] bg-white/[0.02] py-3.5"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0A0A0A] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0A0A0A] to-transparent sm:w-24" />
          <Marquee
            pauseOnHover
            repeat={3}
            className="[--duration:34s] [--gap:2rem]"
          >
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-white"
              >
                <span className="size-1.5 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
                {tech}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
