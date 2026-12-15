'use client';

import React from 'react';
import {
  CheckCircle2,
  Cpu,
  CreditCard,
  Lock,
  Shield,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { AnimatedShinyText } from '@/components/magic/animated-shiny-text';
import { BlurFade } from '@/components/magic/blur-fade';
import { BorderBeam } from '@/components/magic/border-beam';
import { MagicCard } from '@/components/magic/magic-card';
import { NumberTicker } from '@/components/magic/number-ticker';

export default function TechCapabilities() {
  return (
    <section
      id="tech"
      className="relative overflow-hidden border-t border-white/5 bg-[#0D0D10]/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[110px]" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl space-y-12">
        <div className="space-y-4 text-center">
          <BlurFade inView delay={0.05}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold">
              <Sparkles className="size-3.5 text-cyan-400" />
              <AnimatedShinyText className="text-cyan-300/80">
                معايير هندسية متقدمة
              </AnimatedShinyText>
            </div>
          </BlurFade>

          <BlurFade inView delay={0.12}>
            <h2 className="font-kufi text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              كيف نصنع الفارق في مشاريعك الرقمية؟
            </h2>
          </BlurFade>

          <BlurFade inView delay={0.18}>
            <p className="mx-auto max-w-2xl font-cairo text-sm text-zinc-400 sm:text-base">
              نجمع بين أحدث ما توصلت إليه تقنيات تطوير الويب وأنظمة الذكاء الاصطناعي
              لتقديم منتجات رقمية قابلة للتوسع والنمو السريع.
            </p>
          </BlurFade>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* الذكاء الاصطناعي */}
          <BlurFade inView delay={0.06} className="h-full md:col-span-4">
            <MagicCard
              className="h-full rounded-3xl [--color-background:#101014] [&>div]:h-full"
              gradientFrom="#a855f7"
              gradientTo="#22d3ee"
              gradientOpacity={0.1}
            >
              <div className="relative flex h-full flex-col gap-5 p-6 sm:p-8">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400">
                    <Cpu className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-kufi text-base font-bold text-white sm:text-lg">
                      محركات ذكاء اصطناعي مخصصة
                    </h3>
                    <p className="mt-1.5 font-cairo text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      دمج نماذج Gemini التوليدية وOpenAI لتحليل البيانات، إنشاء
                      المحتوى، ومحادثة العملاء الذكية.
                    </p>
                  </div>
                </div>

                <div className="mt-auto space-y-2.5 rounded-2xl border border-white/[0.06] bg-black/30 p-3.5">
                  <div className="flex items-center justify-between text-[10px] text-zinc-500">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      Gemini 2.5 متصل
                    </span>
                    <span className="font-mono">1.2s</span>
                  </div>
                  <div className="flex flex-col gap-2 text-[11px]">
                    <div className="max-w-[85%] self-start rounded-2xl rounded-tr-sm bg-white/[0.06] px-3 py-2 text-zinc-300">
                      حلّل لي أداء متجرنا هذا الشهر
                    </div>
                    <div className="max-w-[92%] self-end rounded-2xl rounded-tl-sm border border-purple-400/20 bg-purple-500/10 px-3 py-2 leading-relaxed text-purple-100">
                      المبيعات +28%، وأفضل فئة هي الإلكترونيات. أوصي بحملة استهداف
                      للعملاء المتكررين.
                    </div>
                  </div>
                </div>
              </div>
              <BorderBeam
                size={130}
                duration={9}
                colorFrom="#a855f7"
                colorTo="#22d3ee"
              />
            </MagicCard>
          </BlurFade>

          {/* السرعة */}
          <BlurFade inView delay={0.12} className="h-full md:col-span-2">
            <MagicCard
              className="h-full rounded-3xl [--color-background:#101014] [&>div]:h-full"
              gradientFrom="#f59e0b"
              gradientTo="#22d3ee"
              gradientOpacity={0.1}
            >
              <div className="flex h-full flex-col justify-between gap-5 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-500/10 text-amber-400">
                    <Zap className="size-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-zinc-400">
                    Next.js 15
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline gap-1">
                    <NumberTicker
                      value={0.38}
                      decimalPlaces={2}
                      className="font-kufi text-5xl font-extrabold tracking-tight text-white"
                    />
                    <span className="font-kufi text-xl font-bold text-amber-400">
                      s
                    </span>
                  </div>
                  <h3 className="mt-1 font-kufi text-sm font-bold text-white">
                    سرعة استجابة فائقة
                  </h3>
                  <p className="mt-2 font-cairo text-xs leading-relaxed text-zinc-400">
                    بنية برمجية معززة تعتمد على Next.js App Router وServer
                    Components لتحميل الصفحات في أجزاء من الثانية.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-zinc-500">
                    <span>Largest Contentful Paint</span>
                    <span className="font-mono text-emerald-400">0.38s</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full w-[92%] rounded-full bg-gradient-to-l from-amber-400 to-cyan-400" />
                  </div>
                </div>
              </div>
            </MagicCard>
          </BlurFade>

          {/* RTL */}
          <BlurFade inView delay={0.18} className="h-full md:col-span-2">
            <MagicCard
              className="h-full rounded-3xl [--color-background:#101014] [&>div]:h-full"
              gradientFrom="#c084fc"
              gradientTo="#22d3ee"
              gradientOpacity={0.1}
            >
              <div className="relative flex h-full flex-col justify-between gap-5 overflow-hidden p-6">
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400">
                    <Smartphone className="size-5" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">RTL / 100%</span>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-5 top-1/2 -translate-y-1/2 select-none font-kufi text-[9rem] font-extrabold leading-none text-white/[0.035]"
                >
                  ع
                </div>

                <div className="relative">
                  <h3 className="font-kufi text-sm font-bold text-white">
                    تصميم متجاوب ومتكامل للـ RTL
                  </h3>
                  <p className="mt-2 font-cairo text-xs leading-relaxed text-zinc-400">
                    هندسة بصرية تحترم خصوصية اللغة العربية بدقة عالية وخطوط كوفية
                    أنيقة متناسقة مع كافة الأجهزة.
                  </p>
                </div>

                <div className="relative flex gap-1.5">
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] text-zinc-400">
                    Cairo
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] text-zinc-400">
                    Kufi
                  </span>
                </div>
              </div>
            </MagicCard>
          </BlurFade>

          {/* الأمان والدفع */}
          <BlurFade inView delay={0.24} className="h-full md:col-span-4">
            <MagicCard
              className="h-full rounded-3xl [--color-background:#101014] [&>div]:h-full"
              gradientFrom="#10b981"
              gradientTo="#22d3ee"
              gradientOpacity={0.1}
            >
              <div className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-400">
                    <Shield className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-kufi text-base font-bold text-white sm:text-lg">
                      أمان وتوافق مع بوابات الدفع
                    </h3>
                    <p className="mt-1.5 font-cairo text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      تشفير بيانات صارم وربط آمن مع بوابات الدفع الإقليمية والدولية
                      (Apple Pay، مدى، Stripe).
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {['Apple Pay', 'مدى', 'Stripe', 'Visa', 'SSL 256-bit'].map(
                    (label) => (
                      <span
                        key={label}
                        className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-zinc-300"
                      >
                        <CreditCard className="size-3 text-emerald-400" />
                        {label}
                      </span>
                    ),
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    'تشفير كامل للبيانات',
                    'توافق مع بوابات الخليج',
                    'مراجعة أمنية قبل الإطلاق',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-[11px] text-zinc-400"
                    >
                      <CheckCircle2 className="size-3.5 shrink-0 text-emerald-400" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                  <Lock className="size-3.5 text-cyan-400" />
                  جميع الاتصالات مشفّرة عبر HTTPS ومحمية من هجمات الحقن.
                </div>
              </div>
            </MagicCard>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
