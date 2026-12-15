'use client';

import React from 'react';
import {
  ArrowLeft,
  Sparkles,
  Code2,
  Zap,
  Bot,
  Database,
  ShoppingBag,
  Globe,
  ShieldCheck,
  TrendingUp,
  Gauge,
  MousePointerClick,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AuroraText } from '@/components/magic/aurora-text';
import { AnimatedGridPattern } from '@/components/magic/animated-grid-pattern';
import { Meteors } from '@/components/magic/meteors';
import { NumberTicker } from '@/components/magic/number-ticker';
import { Marquee } from '@/components/magic/marquee';
import { MagicCard } from '@/components/magic/magic-card';
import { BorderBeam } from '@/components/magic/border-beam';
import { OrbitingCircles } from '@/components/magic/orbiting-circles';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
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

function Stat({
  value,
  suffix,
  label,
  decimalPlaces = 0,
}: {
  value: number;
  suffix: string;
  label: string;
  decimalPlaces?: number;
}) {
  return (
    <div className="px-1 text-center lg:text-right">
      <div className="flex items-baseline justify-center gap-0.5 lg:justify-start">
        <NumberTicker
          value={value}
          decimalPlaces={decimalPlaces}
          className="font-kufi text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
        />
        <span className="font-kufi text-base font-bold text-purple-400 sm:text-lg">
          {suffix}
        </span>
      </div>
      <p className="mt-1 text-[10px] text-zinc-500 sm:text-[11px]">{label}</p>
    </div>
  );
}

function DashboardPreview() {
  const bars = [42, 68, 54, 82, 64, 92, 76];

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#08080B] p-4 sm:p-5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(168,85,247,0.18),transparent_45%),radial-gradient(circle_at_90%_100%,rgba(34,211,238,0.12),transparent_45%)]" />

      {/* Top bar داخل اللوحة */}
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 font-kufi text-[10px] font-bold text-black">
            FC
          </div>
          <div>
            <p className="font-kufi text-[11px] font-bold text-white">لوحة النمو</p>
            <p className="text-[9px] text-zinc-500">آخر 7 أيام</p>
          </div>
        </div>
        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[9px] font-medium text-emerald-300">
          مباشر
        </span>
      </div>

      {/* KPI cards */}
      <div className="relative mt-5 grid grid-cols-3 gap-2">
        {[
          { label: 'الزيارات', value: '48.2K', color: 'text-purple-300' },
          { label: 'التحويل', value: '6.8%', color: 'text-cyan-300' },
          { label: 'الإيراد', value: '32K', color: 'text-amber-300' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5"
          >
            <p className="text-[8px] text-zinc-500">{item.label}</p>
            <p className={`mt-1 font-kufi text-sm font-bold ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div className="relative mt-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
        <div className="flex items-center justify-between">
          <p className="text-[9px] text-zinc-400">نمو المبيعات</p>
          <span className="text-[9px] font-medium text-emerald-400">+24%</span>
        </div>
        <div className="mt-3 flex h-20 items-end gap-1.5">
          {bars.map((height, index) => (
            <div
              key={index}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-purple-600/40 to-cyan-400/80"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>

      {/* آخر طلب */}
      <div className="relative mt-3 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2">
        <MousePointerClick className="size-3.5 shrink-0 text-cyan-400" />
        <p className="truncate text-[9px] text-zinc-400">
          أحدث طلب: <span className="text-white">متجر نكست الذكي</span>
        </p>
        <span className="mr-auto shrink-0 rounded-full bg-purple-500/15 px-2 py-0.5 text-[8px] text-purple-300">
          جديد
        </span>
      </div>
    </div>
  );
}

export default function Hero({ onExploreClick, onContactClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[92vh] items-center overflow-hidden px-4 pb-14 pt-28 sm:px-6 sm:pt-32 lg:px-8"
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

      <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-purple-700/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* العمود النصي (يمين في RTL) */}
          <div className="space-y-7 text-center lg:col-span-6 lg:text-right">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="size-3.5 text-purple-400" />
              <span className="text-[11px] font-semibold text-cyan-400 sm:text-xs">
                Fast-Code
              </span>
              <span className="text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span className="text-[11px] font-medium text-zinc-300 sm:text-xs">
                حيث تلتقي السرعة والجمال
              </span>
              <span className="text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span className="text-[11px] font-medium text-purple-400 sm:text-xs">
                حلول ويب &amp; ذكاء اصطناعي
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-balance font-kufi text-3xl font-extrabold leading-[1.35] tracking-tight text-white sm:text-4xl sm:leading-[1.3] lg:text-[2.85rem] xl:text-[3.25rem]"
            >
              أبني مواقع ويب ذكية{' '}
              <AuroraText>وتطبيقات مدعومة</AuroraText>{' '}
              بالذكاء الاصطناعي
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: 'easeOut' }}
              className="mx-auto max-w-xl text-balance font-cairo text-sm leading-relaxed text-zinc-400 sm:text-base lg:mx-0"
            >
              نطوّر منصات ويب فائقة السرعة، متاجر إلكترونية متقدمة، وحلول ذكاء
              اصطناعي مخصصة تلبي أعلى معايير الأداء وتمنح عملاءك تجربة استخدام
              استثنائية من اليوم الأول.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: 'easeOut' }}
              className="flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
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
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 font-kufi text-sm font-semibold text-zinc-200 backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.06] sm:w-auto"
              >
                تواصل معي
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-zinc-400 lg:justify-start"
            >
              <span className="flex items-center gap-1.5">
                <Zap className="size-4 text-cyan-400" />
                سرعة فائقة (Score 98+)
              </span>
              <span className="flex items-center gap-1.5">
                <Code2 className="size-4 text-purple-400" />
                كود نظيف بهيكلية Next.js الحديثة
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-4 text-amber-400" />
                دمج ذكي لنماذج AI التوليدية
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mx-auto grid max-w-md grid-cols-3 gap-2 border-t border-white/[0.07] pt-5 lg:mx-0"
            >
              <Stat value={120} suffix="+" label="مشروع منجز" />
              <Stat value={98} suffix="%" label="رضا العملاء" />
              <Stat value={0.38} suffix="s" label="متوسط التحميل" decimalPlaces={2} />
            </motion.div>
          </div>

          {/* العمود البصري (يسار في RTL) */}
          <div className="relative mx-auto mt-4 w-full max-w-[540px] lg:col-span-6 lg:mt-0">
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-purple-600/20 via-fuchsia-500/10 to-cyan-500/20 blur-[90px]" />

            {/* أيقونات تدور حول المعاينة */}
            <div className="pointer-events-none absolute inset-0 z-0 hidden items-center justify-center xl:flex">
              <OrbitingCircles
                radius={252}
                duration={38}
                iconSize={44}
                path={false}
                className="border border-white/10 bg-[#0B0B0F]/90 text-purple-300 shadow-xl shadow-black/40 backdrop-blur-md"
              >
                <Code2 className="size-5" />
                <Database className="size-5" />
                <Bot className="size-5" />
                <ShoppingBag className="size-5" />
                <Globe className="size-5" />
              </OrbitingCircles>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 26, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <MagicCard
                className="rounded-3xl [--color-background:#0B0B0F]"
                gradientFrom="#a855f7"
                gradientTo="#22d3ee"
                gradientOpacity={0.18}
              >
                <div className="relative p-2.5 sm:p-3">
                  {/* شريط المتصفح */}
                  <div className="flex items-center gap-2 px-1.5 pb-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-rose-500/70" />
                      <span className="size-2.5 rounded-full bg-amber-400/70" />
                      <span className="size-2.5 rounded-full bg-emerald-400/70" />
                    </div>
                    <div
                      dir="ltr"
                      className="mx-auto flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-black/40 px-2.5 py-1 font-mono text-[9px] text-zinc-500"
                    >
                      <ShieldCheck className="size-2.5 text-emerald-400" />
                      fastcode.dev/dashboard
                    </div>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[8px] font-medium text-emerald-300">
                      LIVE
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                    <DashboardPreview />
                  </div>

                  <div className="flex items-center justify-between px-1.5 pt-3 text-[9px] text-zinc-500">
                    <span className="flex items-center gap-1">
                      <Gauge className="size-3 text-cyan-400" />
                      Lighthouse 99
                    </span>
                    <span className="font-mono">0.38s · RTL</span>
                  </div>
                </div>
                <BorderBeam
                  size={130}
                  duration={8}
                  colorFrom="#a855f7"
                  colorTo="#22d3ee"
                />
              </MagicCard>
            </motion.div>

            {/* بطاقات عائمة */}
            <div
              className="animate-float absolute -right-3 top-14 z-20 hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#0B0B0F]/90 px-3 py-2 shadow-xl shadow-black/40 backdrop-blur-md sm:flex"
              style={{ animationDelay: '-1.2s' }}
            >
              <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400">
                <TrendingUp className="size-4" />
              </div>
              <div>
                <p className="font-kufi text-xs font-bold text-white">+135%</p>
                <p className="text-[9px] text-zinc-500">معدل التحويل</p>
              </div>
            </div>

            <div
              className="animate-float absolute -left-4 bottom-16 z-20 hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#0B0B0F]/90 px-3 py-2 shadow-xl shadow-black/40 backdrop-blur-md sm:flex"
              style={{ animationDelay: '-3s' }}
            >
              <div className="flex size-8 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
                <Zap className="size-4" />
              </div>
              <div>
                <p className="font-kufi text-xs font-bold text-white">0.38s</p>
                <p className="text-[9px] text-zinc-500">زمن التحميل</p>
              </div>
            </div>
          </div>
        </div>

        {/* شريط التقنيات المتحرك */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="relative mt-14 overflow-hidden border-y border-white/[0.08] bg-white/[0.02] py-3 sm:mt-16"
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
                className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-zinc-500"
              >
                <span className="size-1.5 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
                {tech}
              </span>
            ))}
          </Marquee>
        </motion.div>
      </div>
    </section>
  );
}
