'use client';

import React from 'react';
import { Clock, Gauge, HeartHandshake, Rocket } from 'lucide-react';
import { BlurFade } from '@/components/magic/blur-fade';
import { DotPattern } from '@/components/magic/dot-pattern';
import { NumberTicker } from '@/components/magic/number-ticker';

const STATS = [
  {
    value: 1000,
    suffix: '+',
    label: 'هدفنا مشروع منشور حقيقي',
    description: 'تمكين وبناء المشاريع الرقمية والذكية',
    icon: Rocket,
    iconClass: 'bg-purple-500/10 text-purple-400',
    decimalPlaces: 0,
  },
  {
    value: 98,
    suffix: '%',
    label: 'رسالتنا: سورية جديدة متقدمة',
    description: 'بناء وتطوير كفاءات وحلول رقمية رائدة',
    icon: HeartHandshake,
    iconClass: 'bg-cyan-500/10 text-cyan-400',
    decimalPlaces: 0,
  },
  {
    value: 0.38,
    suffix: 's',
    label: 'أسعارنا الأرخص بالسوق',
    description: 'أفضل تكلفة مع أسرع سرعة تحميل ممكنة',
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
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-64 w-[min(560px,130vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 min-[420px]:grid-cols-2 sm:gap-8 sm:px-6 lg:grid-cols-4 lg:px-8">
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
                <p className="mt-1 font-kufi text-xs font-bold text-white sm:text-sm">
                  {stat.label}
                </p>
                <p className="mt-1 max-w-[16rem] text-xs leading-relaxed text-white sm:text-sm">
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
