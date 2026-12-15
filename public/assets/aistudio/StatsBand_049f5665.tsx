'use client';

import React from 'react';
import { Clock, Gauge, HeartHandshake, Rocket } from 'lucide-react';
import { BlurFade } from '@/components/magic/blur-fade';
import { DotPattern } from '@/components/magic/dot-pattern';
import { NumberTicker } from '@/components/magic/number-ticker';

const STATS = [
  {
    value: 120,
    suffix: '+',
    label: 'مشروع منجز',
    description: 'من مواقع ومتاجر وتطبيقات ذكاء اصطناعي',
    icon: Rocket,
    iconClass: 'bg-purple-500/10 text-purple-400',
    decimalPlaces: 0,
  },
  {
    value: 98,
    suffix: '%',
    label: 'رضا العملاء',
    description: 'بناءً على تقييمات ما بعد التسليم',
    icon: HeartHandshake,
    iconClass: 'bg-cyan-500/10 text-cyan-400',
    decimalPlaces: 0,
  },
  {
    value: 0.38,
    suffix: 's',
    label: 'متوسط التحميل',
    description: 'على اتصال 4G واقعي',
    icon: Gauge,
    iconClass: 'bg-amber-500/10 text-amber-400',
    decimalPlaces: 2,
  },
  {
    value: 24,
    suffix: 'h',
    label: 'أقصى وقت رد',
    description: 'على كل الطلبات والاستفسارات',
    icon: Clock,
    iconClass: 'bg-emerald-500/10 text-emerald-400',
    decimalPlaces: 0,
  },
];

export default function StatsBand() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#0B0B0E] py-14">
      <DotPattern
        width={22}
        height={22}
        className="text-white/[0.09] [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_75%)]"
      />
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-64 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <BlurFade key={stat.label} inView delay={index * 0.08}>
              <div className="flex flex-col items-center text-center">
                <div
                  className={`mb-3 flex size-10 items-center justify-center rounded-xl border border-white/10 ${stat.iconClass}`}
                >
                  <Icon className="size-4.5" />
                </div>
                <div className="flex items-baseline gap-0.5">
                  <NumberTicker
                    value={stat.value}
                    decimalPlaces={stat.decimalPlaces}
                    className="font-kufi text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                  />
                  <span className="font-kufi text-lg font-bold text-purple-400">
                    {stat.suffix}
                  </span>
                </div>
                <p className="mt-1 font-kufi text-xs font-bold text-zinc-200 sm:text-sm">
                  {stat.label}
                </p>
                <p className="mt-1 max-w-[190px] text-[10px] leading-relaxed text-zinc-500 sm:text-[11px]">
                  {stat.description}
                </p>
              </div>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}
