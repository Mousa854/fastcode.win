'use client';

import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Sparkles,
  ShoppingBag,
  BarChart3,
  Globe,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BlurFade } from '@/components/magic/blur-fade';
import { MagicCard } from '@/components/magic/magic-card';
import { BorderBeam } from '@/components/magic/border-beam';
import { DotPattern } from '@/components/magic/dot-pattern';
import { OrbitingCircles } from '@/components/magic/orbiting-circles';

interface SplitShowcaseProps {
  onExploreTemplates: () => void;
  onSelectCategory: (
    category:
      | 'الكل'
      | 'مواقع شركات'
      | 'متاجر إلكترونية'
      | 'تطبيقات ذكاء اصطناعي'
      | 'لوحات تحكم',
  ) => void;
}

export default function SplitShowcase({
  onExploreTemplates,
  onSelectCategory,
}: SplitShowcaseProps) {
  return (
    <section
      id="showcase"
      className="relative w-full overflow-hidden border-y border-zinc-200 bg-white py-20 text-zinc-900 lg:py-28"
    >
      {/* توهج علوي خفيف */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-purple-50/80 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* العمود النصي (يمين في RTL) */}
          <div className="space-y-6 text-right lg:col-span-5 lg:pr-2">
            <BlurFade inView delay={0.05}>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100 px-3.5 py-1 text-xs font-semibold text-zinc-700">
                <Sparkles className="size-3.5 text-amber-500" />
                <span>Fast-Code Showcase</span>
                <span className="text-zinc-400">·</span>
                <span className="font-medium text-purple-600">قوالب ونماذج حصرية</span>
              </div>
            </BlurFade>

            <BlurFade inView delay={0.12}>
              <h2 className="font-cairo text-3xl font-extrabold leading-[1.25] tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
                اختر وخصّص التصميم الأنسب لمشروعك
              </h2>
            </BlurFade>

            <BlurFade inView delay={0.18}>
              <p className="font-cairo text-base leading-relaxed text-[#4B5563] sm:text-lg">
                وفّر وقتك مع قوالب احترافية جاهزة وعالية السرعة، وشاهد الفرق الذي
                يصنعه التصميم المتقن لعملائك.
              </p>
            </BlurFade>

            <BlurFade inView delay={0.24}>
              <ul className="space-y-3 pt-2 text-sm text-zinc-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                  <span>جاهزة للإطلاق والتخصيص في غضون أيام قليلة</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Zap className="size-4 shrink-0 text-cyan-600" />
                  <span>كود خفيف بدون حزم ثقيلة لسرعة خارقة على كل الأجهزة</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="size-4 shrink-0 text-purple-600" />
                  <span>دعم فني وتحديثات متواصلة مع ضمان الأداء بنسبة 100%</span>
                </li>
              </ul>
            </BlurFade>

            <BlurFade inView delay={0.3}>
              <div className="pt-4">
                <button
                  onClick={onExploreTemplates}
                  className="group inline-flex items-center gap-3.5 rounded-2xl bg-zinc-950 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-zinc-950/15 transition-all hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-zinc-950/25 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-zinc-900 sm:text-base"
                >
                  <span>استعرض التصاميم الجاهزة</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-zinc-950 shadow-sm transition-transform duration-300 group-hover:-translate-x-1.5">
                    <ArrowLeft className="size-4 stroke-[2.5]" />
                  </span>
                </button>
              </div>
            </BlurFade>

            <BlurFade inView delay={0.36}>
              <div className="flex items-center gap-4 pt-2 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  تصميم عربي RTL
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-cyan-500" />
                  أداء 99/100
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-purple-500" />
                  قابل للتخصيص
                </span>
              </div>
            </BlurFade>
          </div>

          {/* العمود البصري (يسار في RTL) */}
          <div className="lg:col-span-7">
            <BlurFade inView delay={0.15} direction="up">
              <MagicCard
                className="rounded-2xl sm:rounded-3xl [--color-background:#F3F4F6] [--color-border:#E2E8F0]"
                gradientFrom="#a855f7"
                gradientTo="#22d3ee"
                gradientColor="#a855f7"
                gradientOpacity={0.06}
              >
                <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-2xl bg-[#F3F4F6] p-5 sm:min-h-[480px] sm:rounded-3xl sm:p-8 lg:p-10">
                  <DotPattern
                    width={20}
                    height={20}
                    cr={1}
                    className="text-zinc-300/80 [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_80%)]"
                  />

                  {/* أيقونات مدارية خلف البطاقات */}
                  <div className="pointer-events-none absolute inset-0 z-0 hidden items-center justify-center xl:flex">
                    <OrbitingCircles
                      radius={210}
                      duration={45}
                      iconSize={42}
                      path={false}
                      className="border border-zinc-200 bg-white/90 text-purple-600 shadow-lg shadow-zinc-900/10 backdrop-blur-sm"
                    >
                      <Globe className="size-4.5" />
                      <ShoppingBag className="size-4.5" />
                      <BarChart3 className="size-4.5" />
                      <Sparkles className="size-4.5" />
                    </OrbitingCircles>
                  </div>

                  {/* النقاط الثلاث أعلى اللوحة */}
                  <div
                    className="absolute right-6 top-4 z-10 flex items-center gap-1.5"
                    aria-hidden="true"
                  >
                    <span className="size-2.5 rounded-full bg-rose-400/80" />
                    <span className="size-2.5 rounded-full bg-amber-400/80" />
                    <span className="size-2.5 rounded-full bg-emerald-400/80" />
                  </div>

                  {/* 3 بطاقات متراكبة */}
                  <div className="relative flex w-full max-w-lg items-center justify-center py-6">
                    {/* البطاقة اليمنى */}
                    <motion.div
                      whileHover={{ scale: 0.95, y: -4 }}
                      onClick={() => onSelectCategory('مواقع شركات')}
                      className="z-0 hidden w-48 translate-x-6 scale-90 cursor-pointer rounded-xl border border-zinc-200 bg-white p-4 opacity-90 shadow-md transition-all duration-300 hover:opacity-100 sm:block sm:w-56 sm:translate-x-8"
                    >
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                        <div className="flex items-center gap-1.5">
                          <Globe className="size-4 text-purple-600" />
                          <span className="text-[11px] font-bold text-zinc-800">
                            موقع شركات
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-zinc-400">0.3s</span>
                      </div>

                      <div className="space-y-2 pt-3">
                        <div className="h-2.5 w-4/5 rounded-full bg-zinc-200" />
                        <div className="h-2 w-full rounded-full bg-zinc-100" />
                        <div className="h-2 w-3/4 rounded-full bg-zinc-100" />
                        <div className="flex gap-1.5 pt-2">
                          <div className="flex h-6 flex-1 items-center justify-center rounded-md border border-purple-100 bg-purple-50 text-[9px] font-bold text-purple-700">
                            رؤى كابيتال
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* البطاقة الوسطى */}
                    <motion.div
                      whileHover={{ y: -6 }}
                      onClick={() => onSelectCategory('متاجر إلكترونية')}
                      className="relative z-10 w-64 cursor-pointer rounded-2xl border border-zinc-300/80 bg-white p-5 shadow-2xl shadow-zinc-400/40 transition-all duration-300 sm:w-72 sm:p-6"
                    >
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                        <div className="flex items-center gap-2">
                          <div className="flex size-7 items-center justify-center rounded-lg border border-cyan-100 bg-cyan-50 text-cyan-600">
                            <ShoppingBag className="size-4" />
                          </div>
                          <div>
                            <h3 className="font-cairo text-xs font-bold text-zinc-900">
                              متجر نكست الذكي
                            </h3>
                            <span className="text-[10px] font-medium text-emerald-600">
                              مكتمل وجاهز للطلب
                            </span>
                          </div>
                        </div>
                        <span className="rounded-full bg-[#FACC15] px-2 py-0.5 text-[10px] font-bold text-zinc-950">
                          الأكثر طلباً
                        </span>
                      </div>

                      <div className="space-y-3 py-4">
                        <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-gradient-to-tr from-cyan-900/10 via-zinc-100 to-purple-900/10 p-3">
                          <div>
                            <span className="block text-[10px] text-zinc-500">
                              إجمالي مبيعات اليوم
                            </span>
                            <span className="font-mono text-sm font-bold text-zinc-900">
                              14,250 ر.س
                            </span>
                          </div>
                          <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
                            +28%
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] text-zinc-600">
                            <span>سرعة التصفح</span>
                            <span className="font-bold text-zinc-900">99/100</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                            <div className="h-full w-[99%] bg-gradient-to-l from-cyan-500 to-purple-600" />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-100 pt-2 text-[11px]">
                        <span className="font-medium text-zinc-500">Next.js + AI</span>
                        <span className="flex items-center gap-1 font-bold text-purple-600 hover:underline">
                          معاينة القالب
                          <ArrowLeft className="size-3" />
                        </span>
                      </div>

                      <BorderBeam
                        size={70}
                        duration={7}
                        colorFrom="#7c3aed"
                        colorTo="#0891b2"
                      />
                    </motion.div>

                    {/* البطاقة اليسرى */}
                    <motion.div
                      whileHover={{ scale: 0.95, y: -4 }}
                      onClick={() => onSelectCategory('لوحات تحكم')}
                      className="z-0 hidden w-48 -translate-x-6 scale-90 cursor-pointer rounded-xl border border-zinc-200 bg-white p-4 opacity-90 shadow-md transition-all duration-300 hover:opacity-100 sm:block sm:w-56 sm:-translate-x-8"
                    >
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                        <div className="flex items-center gap-1.5">
                          <BarChart3 className="size-4 text-blue-600" />
                          <span className="text-[11px] font-bold text-zinc-800">
                            لوحة تحكم
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-blue-600">مباشر</span>
                      </div>

                      <div className="space-y-2 pt-3">
                        <div className="flex h-12 items-end gap-1.5 px-1 pt-2">
                          <div className="h-[40%] w-1/4 rounded-t-sm bg-blue-200" />
                          <div className="h-[65%] w-1/4 rounded-t-sm bg-blue-300" />
                          <div className="h-[50%] w-1/4 rounded-t-sm bg-blue-400" />
                          <div className="h-[90%] w-1/4 rounded-t-sm bg-blue-600" />
                        </div>
                        <div className="h-2 w-full rounded-full bg-zinc-100" />
                      </div>
                    </motion.div>
                  </div>

                  {/* شارة عائمة */}
                  <div
                    className="animate-float absolute bottom-5 left-5 z-20 hidden items-center gap-2 rounded-2xl border border-zinc-200 bg-white/90 px-3 py-2 shadow-xl shadow-zinc-900/10 backdrop-blur-md sm:flex"
                    style={{ animationDelay: '-2s' }}
                  >
                    <span className="font-mono text-[10px] text-zinc-500">
                      Lighthouse
                    </span>
                    <span className="font-kufi text-sm font-extrabold text-emerald-600">
                      99
                    </span>
                  </div>
                </div>
              </MagicCard>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
