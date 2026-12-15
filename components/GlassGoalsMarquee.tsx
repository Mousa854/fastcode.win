'use client';

import React from 'react';
import GlassCard, { GlassCardAccent } from './GlassCard';

export interface GoalCardItem {
  label: string;
  headline: string;
  subtext: string;
  accent: GlassCardAccent;
  glowRgb: string;
  isLtrHeadline?: boolean;
}

const FEATURED_CARDS: GoalCardItem[] = [
  {
    label: 'هدفنا',
    headline: '+1,000',
    subtext: 'مشروع متميز حقيقي على الإنترنت',
    accent: 'cyan',
    glowRgb: '34, 211, 238',
    isLtrHeadline: true,
  },
  {
    label: 'رسالتنا',
    headline: 'سورية متقدمة',
    subtext: 'تعميم التحول الرقمي وحلول AI',
    accent: 'purple',
    glowRgb: '168, 85, 247',
  },
  {
    label: 'أسعارنا',
    headline: 'الأقل تكلفة في السوق',
    subtext: 'جودة وتكلفة منافسة تناسب طموحك',
    accent: 'emerald',
    glowRgb: '16, 185, 129',
  },
];

export default function GlassGoalsMarquee() {
  return (
    <div className="page-shell relative z-10 grid w-full grid-cols-1 gap-2.5 px-3 py-3 sm:grid-cols-3 sm:gap-4 sm:px-4 sm:py-6 md:gap-5 lg:gap-6">
      {FEATURED_CARDS.map((card) => (
        <GlassCard key={card.label} {...card} />
      ))}
    </div>
  );
}
