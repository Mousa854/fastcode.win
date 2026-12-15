'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { BorderBeam } from '@/components/magic/border-beam';
import { Rocket, Globe, BadgeDollarSign } from 'lucide-react';

export type GlassCardAccent = 'cyan' | 'purple' | 'emerald';

export interface GlassCardProps {
  label: string;
  headline: string;
  subtext: string;
  accent?: GlassCardAccent;
  accentTextClass?: string;
  glowRgb?: string;
  floatDelay?: string;
  waveDelay?: string;
  isLtrHeadline?: boolean;
  className?: string;
}

const ACCENT_CONFIG: Record<
  GlassCardAccent,
  {
    rgb: string;
    borderClass: string;
    bgGradient: string;
    radialAmbient: string;
    badgeBorder: string;
    badgeBg: string;
    badgeText: string;
    beamFrom: string;
    beamTo: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  // هدفنا (+1,000) — زجاج داكن نقي مع توهج سماوي أنيق
  cyan: {
    rgb: '34, 211, 238',
    borderClass: 'border-cyan-500/25 hover:border-cyan-400/50',
    bgGradient:
      'linear-gradient(165deg, rgba(10, 20, 32, 0.90) 0%, rgba(8, 14, 22, 0.95) 50%, rgba(6, 8, 14, 0.98) 100%)',
    radialAmbient:
      'radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.16), transparent 70%)',
    badgeBorder: 'border-cyan-400/30',
    badgeBg: 'bg-cyan-950/60',
    badgeText: 'text-cyan-300',
    beamFrom: '#22d3ee',
    beamTo: '#3b82f6',
    icon: Rocket,
  },
  // رسالتنا (سورية متقدمة) — زجاج داكن ملكي مع توهج أرجواني ناعم
  purple: {
    rgb: '168, 85, 247',
    borderClass: 'border-purple-500/25 hover:border-purple-400/50',
    bgGradient:
      'linear-gradient(165deg, rgba(22, 12, 34, 0.90) 0%, rgba(14, 8, 22, 0.95) 50%, rgba(8, 6, 14, 0.98) 100%)',
    radialAmbient:
      'radial-gradient(circle at 50% 0%, rgba(168, 85, 247, 0.16), transparent 70%)',
    badgeBorder: 'border-purple-400/30',
    badgeBg: 'bg-purple-950/60',
    badgeText: 'text-purple-300',
    beamFrom: '#a855f7',
    beamTo: '#ec4899',
    icon: Globe,
  },
  // أسعارنا (الأرخص بالسوق) — زجاج داكن راقٍ مع لمسة زمردية متزنة
  emerald: {
    rgb: '16, 185, 129',
    borderClass: 'border-emerald-500/25 hover:border-emerald-400/50',
    bgGradient:
      'linear-gradient(165deg, rgba(10, 26, 20, 0.90) 0%, rgba(7, 18, 14, 0.95) 50%, rgba(5, 12, 10, 0.98) 100%)',
    radialAmbient:
      'radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.16), transparent 70%)',
    badgeBorder: 'border-emerald-400/30',
    badgeBg: 'bg-emerald-950/60',
    badgeText: 'text-emerald-300',
    beamFrom: '#10b981',
    beamTo: '#06b6d4',
    icon: BadgeDollarSign,
  },
};

export default function GlassCard({
  label,
  headline,
  subtext,
  accent = 'cyan',
  glowRgb,
  floatDelay = '0s',
  isLtrHeadline = false,
  className,
}: GlassCardProps) {
  const cfg = ACCENT_CONFIG[accent];
  const resolvedRgb = glowRgb ?? cfg.rgb;
  const IconComponent = cfg.icon;

  return (
    <div
      className="glass-wave-card-float w-full"
      style={{ animationDelay: floatDelay }}
    >
      <article
        dir="rtl"
        style={
          {
            background: cfg.bgGradient,
            '--card-glow-rgb': resolvedRgb,
          } as React.CSSProperties
        }
        className={cn(
          'glass-marquee-card group/card relative flex min-h-0 w-full cursor-pointer flex-row items-center justify-start gap-3.5 overflow-hidden rounded-2xl border px-3.5 py-3 text-right backdrop-blur-xl transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-2xl sm:min-h-[185px] sm:flex-col sm:justify-between sm:px-6 sm:py-5 sm:text-center break-words [word-wrap:break-word]',
          cfg.borderClass,
          className,
        )}
      >
        {/* إضاءة محيطية داخلية ناعمة ومنبثقة من الأعلى */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover/card:opacity-100"
          style={{ background: cfg.radialAmbient }}
        />

        {/* لمعة زجاجية خافتة من الأعلى */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-black/30 opacity-90 transition-opacity duration-300 group-hover/card:opacity-100"
        />

        {/* خط إضاءة علوي رفيع ودقيق */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* شارة العنوان العلوي (شريط كبسولي داكن أنيق عالي التباين) */}
        <span
          className={cn(
            'relative z-10 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-kufi text-[11px] sm:text-xs font-bold backdrop-blur-md shadow-inner shrink-0 transition-colors',
            cfg.badgeBorder,
            cfg.badgeBg,
            cfg.badgeText,
          )}
        >
          <IconComponent className="size-3.5 shrink-0 opacity-90" />
          <span>{label}</span>
        </span>

        {/* المحتوى الرئيسي: تباين عالي جداً بنص أبيض ناصع فوق الزجاج الداكن (WCAG AAA) */}
        <div className="relative z-10 flex flex-1 min-w-0 flex-col items-start sm:items-center gap-0.5 sm:gap-2 sm:my-auto sm:py-2 overflow-hidden">
          <h3
            dir={isLtrHeadline ? 'ltr' : undefined}
            className="font-kufi text-base sm:text-2xl lg:text-[1.75rem] font-black leading-snug tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover/card:text-white break-words [word-wrap:break-word]"
          >
            {headline}
          </h3>

          <p className="font-cairo text-[11px] sm:text-sm font-semibold text-zinc-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] transition-colors group-hover/card:text-zinc-200 break-words [word-wrap:break-word]">
            {subtext}
          </p>
        </div>

        {/* مؤشر سفلي ناعم ومتناسق مع لون الهوية */}
        <span
          aria-hidden="true"
          className="hidden sm:inline-block relative z-10 h-[2.5px] w-8 rounded-full bg-white/30 transition-all duration-300 group-hover/card:w-12 group-hover/card:bg-white/70 shrink-0"
        />

        {/* شعاع ليزري أنيق يطوف حول الإطار */}
        <BorderBeam
          size={70}
          duration={8}
          colorFrom={cfg.beamFrom}
          colorTo={cfg.beamTo}
          borderWidth={1.5}
        />
      </article>
    </div>
  );
}
