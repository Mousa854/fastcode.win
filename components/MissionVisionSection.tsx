'use client';

import React from 'react';
import {
  ArrowLeft,
  BadgeDollarSign,
  Clock,
  Cpu,
  Globe,
  Layers,
  Rocket,
  TrendingUp,
} from 'lucide-react';
import { motion } from 'motion/react';
import { MagicCard } from '@/components/magic/magic-card';
import { BorderBeam } from '@/components/magic/border-beam';
import { DotPattern } from '@/components/magic/dot-pattern';
import PerspectiveLaserBackground from '@/components/PerspectiveLaserBackground';
import { MissionVisionSkeleton } from '@/components/SectionSkeletons';

interface MissionVisionSectionProps {
  onContactClick: () => void;
  sectionId?: string;
  isLoading?: boolean;
}

export default function MissionVisionSection({
  onContactClick,
  sectionId = 'mission',
  isLoading = false,
}: MissionVisionSectionProps) {
  if (isLoading) {
    return <MissionVisionSkeleton sectionId={sectionId} />;
  }

  return (
    <section
      id={sectionId || undefined}
      className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#000000] px-4 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-20 lg:px-10 lg:pt-32 lg:pb-24 text-white scroll-mt-20 sm:scroll-mt-28 lg:scroll-mt-32"
    >
      {/* 
        خلفية الإشعاع الليزري المنظوري المستوحاة بدقة من الصورة المرجعية:
        - أشعة ليزرية منظورية (Perspective Laser Rays) تنبثق بانسيابية من نقطة التلاشي المركزية خلف الكروت
        - مستوى الضوء أقل من 70% في كل الأوقات (الأقصى 60% = 0.60)
        - حركة الإشعاع تتنفس بنعومة بين 20% و 60% بحركة بطيئة وسلسة واحترافية غير مزعجة للعين
      */}
      <PerspectiveLaserBackground />

      {/* خلفية نقطية ناعمة مندمجة مع التوهجات */}
      <DotPattern
        width={26}
        height={26}
        className="text-white/[0.035] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]"
      />

      {/* الحاوية الرئيسية بعرض مدروس max-w-5xl مع هوامش مريحة ومضبوطة للجوال */}
      <div className="relative z-10 mx-auto max-w-4xl lg:max-w-5xl space-y-5 sm:space-y-8 lg:space-y-9">
        {/* العنوان الرئيسي */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl space-y-1.5 sm:space-y-2 text-center"
        >
          <p className="font-kufi text-[11px] font-bold tracking-wide text-cyan-300 sm:text-sm">
            الرؤية والرسالة · نموذج عمل Fast-Code
          </p>
          <h2 className="text-balance font-kufi text-xl font-extrabold leading-[1.35] text-white sm:text-3xl sm:leading-[1.3] lg:text-[2.35rem]">
            رسالتنا: جسر عبور نحو
            <span className="block mt-0.5 sm:mt-1.5 bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(0,240,255,0.16)]">
              سورية رقمية متقدمة
            </span>
          </h2>
        </motion.div>

        {/* 1. كروت الأرقام الثلاثة (ترتيب منطقي: الهدف ثم الرسالة ثم الأسعار - عرض أفقي مدمج على الجوال لمنع التضخم العمودي) */}
        <div className="grid grid-cols-1 gap-2.5 sm:gap-4 md:grid-cols-3 md:gap-7 lg:gap-8">
          {/* كارت 1 (أولاً منطقياً): هدفنا +1,000 مشروع منشور حقيقي */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full overflow-hidden"
          >
            <MagicCard
              className="mission-card h-full overflow-hidden rounded-xl sm:rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_-6px_rgba(34,211,238,0.12)] [--color-background:rgba(16,16,24,0.90)] [--color-border:rgba(34,211,238,0.2)] [&>div]:h-full"
              gradientFrom="#22d3ee"
              gradientTo="#a855f7"
              gradientOpacity={0.1}
            >
              <div className="flex h-full flex-row items-center justify-start gap-3.5 px-3.5 py-3 text-right backdrop-blur-xl md:flex-col md:justify-center md:gap-2.5 md:p-5 md:text-center overflow-hidden break-words [word-wrap:break-word]">
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="flex size-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300 shrink-0"
                >
                  <Rocket className="size-4.5 sm:size-5" />
                </motion.div>

                <div className="flex flex-1 min-w-0 flex-col items-start md:items-center gap-0.5 md:gap-1.5">
                  <div className="flex flex-wrap items-baseline gap-2 md:flex-col md:items-center md:gap-1">
                    <span className="font-kufi text-lg sm:text-xl md:text-3xl lg:text-4xl font-black text-cyan-300 drop-shadow-[0_0_16px_rgba(34,211,238,0.45)]" dir="ltr">
                      +1,000
                    </span>
                    <h3 className="font-kufi text-xs sm:text-sm lg:text-base font-extrabold text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                      مشروع منشور حقيقي
                    </h3>
                  </div>
                  <p className="font-cairo text-[11px] font-medium text-zinc-300 sm:text-xs">
                    هدفنا تمكين ألف مشروع فعلي على الإنترنت
                  </p>
                </div>
              </div>
              <BorderBeam
                size={75}
                duration={8}
                colorFrom="#22d3ee"
                colorTo="#a855f7"
              />
            </MagicCard>
          </motion.div>

          {/* كارت 2 (ثانياً منطقياً): رسالتنا سورية جديدة متقدمة */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full overflow-hidden"
          >
            <MagicCard
              className="mission-card h-full overflow-hidden rounded-xl sm:rounded-2xl border border-purple-500/25 shadow-[0_0_20px_-6px_rgba(168,85,247,0.14)] [--color-background:rgba(18,16,28,0.90)] [--color-border:rgba(168,85,247,0.25)] [&>div]:h-full"
              gradientFrom="#a855f7"
              gradientTo="#ec4899"
              gradientOpacity={0.12}
            >
              <div className="relative flex h-full flex-row items-center justify-start gap-3.5 px-3.5 py-3 text-right backdrop-blur-xl md:flex-col md:justify-center md:gap-2.5 md:p-5 md:text-center overflow-hidden break-words [word-wrap:break-word]">
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 6 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="flex size-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300 shrink-0"
                >
                  <Globe className="size-4.5 sm:size-5" />
                </motion.div>

                <div className="flex flex-1 min-w-0 flex-col items-start md:items-center gap-0.5 md:gap-1.5">
                  <div className="flex flex-wrap items-baseline gap-2 md:flex-col md:items-center md:gap-1">
                    <span className="font-kufi text-[10px] sm:text-[11px] font-bold text-purple-300">
                      رسالتنا
                    </span>
                    <h3 className="font-kufi text-sm sm:text-base lg:text-xl font-extrabold text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                      سورية جديدة متقدمة
                    </h3>
                  </div>
                  <p className="font-cairo text-[11px] font-medium text-zinc-300 sm:text-xs">
                    تعميم التحول الرقمي لرواد الأعمال والشركات
                  </p>
                </div>
              </div>
              <BorderBeam
                size={85}
                duration={8}
                colorFrom="#a855f7"
                colorTo="#ec4899"
              />
            </MagicCard>
          </motion.div>

          {/* كارت 3 (ثالثاً منطقياً): أسعارنا الأرخص بالسوق */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full overflow-hidden"
          >
            <MagicCard
              className="mission-card h-full overflow-hidden rounded-xl sm:rounded-2xl border border-emerald-500/20 shadow-[0_0_20px_-6px_rgba(16,185,129,0.12)] [--color-background:rgba(16,16,24,0.90)] [--color-border:rgba(16,185,129,0.2)] [&>div]:h-full"
              gradientFrom="#3b82f6"
              gradientTo="#10b981"
              gradientOpacity={0.1}
            >
              <div className="flex h-full flex-row items-center justify-start gap-3.5 px-3.5 py-3 text-right backdrop-blur-xl md:flex-col md:justify-center md:gap-2.5 md:p-5 md:text-center overflow-hidden break-words [word-wrap:break-word]">
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="flex size-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300 shrink-0"
                >
                  <BadgeDollarSign className="size-4.5 sm:size-5" />
                </motion.div>

                <div className="flex flex-1 min-w-0 flex-col items-start md:items-center gap-0.5 md:gap-1.5">
                  <div className="flex flex-wrap items-baseline gap-2 md:flex-col md:items-center md:gap-1">
                    <span className="font-kufi text-[10px] sm:text-[11px] font-bold text-emerald-300">
                      أسعارنا
                    </span>
                    <h3 className="font-kufi text-sm sm:text-base lg:text-xl font-extrabold text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                      الأقل تكلفة في السوق
                    </h3>
                  </div>
                  <p className="font-cairo text-[11px] font-medium text-zinc-300 sm:text-xs">
                    تكلفة مدروسة تناسب المشاريع الناشئة والمتوسطة
                  </p>
                </div>
              </div>
              <BorderBeam
                size={75}
                duration={8}
                colorFrom="#3b82f6"
                colorTo="#10b981"
              />
            </MagicCard>
          </motion.div>
        </div>

        {/* 2. قسم الصياغة التسويقية (The Gap & Solution - Bottom Row - مدمج للجوال ومريح للديسكتوب) */}
        <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-8">
          {/* الفقرة 1 (اليمين): المشكلة */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mission-article-card relative flex h-full flex-col gap-2 sm:gap-3.5 rounded-xl sm:rounded-2xl border border-pink-500/20 bg-[#101018]/85 p-3.5 sm:p-5 lg:p-5.5 backdrop-blur-xl shadow-[0_0_24px_-6px_rgba(236,72,153,0.18)] transition-colors hover:border-pink-400/40 overflow-hidden break-words [word-wrap:break-word]"
          >
            <div className="flex items-center justify-between">
              <span className="font-kufi text-xs sm:text-sm font-bold text-[#FFFFFF]">
                01. التحدي السابق
              </span>
              <div className="flex size-7 sm:size-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-rose-300 shrink-0">
                <Layers className="size-3.5 sm:size-4" />
              </div>
            </div>
            <p className="font-cairo text-xs sm:text-[13px] lg:text-sm leading-relaxed sm:leading-[1.7] font-medium text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] break-words [word-wrap:break-word]">
              في سورية، كانت المواقع الإلكترونية حكراً على الشركات الكبرى بسبب
              التكلفة العالية والوقت الطويل، ما حرم المشاريع الصغيرة والمتوسطة من
              هذه الميزة التنافسية.
            </p>
            <BorderBeam
              size={75}
              duration={8}
              delay={0}
              initialOffset={0}
              borderWidth={1.5}
              colorFrom="#ec4899"
              colorTo="#8b5cf6"
            />
          </motion.article>

          {/* الفقرة 2 (الوسط): الحل */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mission-article-card relative flex h-full flex-col gap-2.5 sm:gap-3.5 rounded-xl sm:rounded-2xl border border-purple-500/30 bg-gradient-to-b from-purple-500/[0.1] to-blue-500/[0.04] p-4 sm:p-5 lg:p-5.5 backdrop-blur-xl shadow-[0_0_28px_-6px_rgba(168,85,247,0.25)] transition-colors hover:border-purple-400/50 overflow-hidden break-words [word-wrap:break-word]"
          >
            <div className="flex items-center justify-between">
              <span className="font-kufi text-xs sm:text-sm font-bold text-purple-300">
                02. حل Fast-Code الذكي
              </span>
              <motion.div
                whileHover={{ rotate: 12 }}
                className="flex size-7 sm:size-8 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300 shrink-0"
              >
                <Cpu className="size-3.5 sm:size-4" />
              </motion.div>
            </div>
            <p className="font-cairo text-xs sm:text-[13px] lg:text-sm leading-relaxed sm:leading-[1.7] font-medium text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] break-words [word-wrap:break-word]">
              مع ثورة{' '}
              <span className="bg-gradient-to-l from-purple-300 to-cyan-300 bg-clip-text font-bold text-transparent">
                الذكاء الاصطناعي
              </span>
              ، تغيّرت القواعد؛ فما كان يستغرق أشهراً ننجزه اليوم خلال أسابيع.
              ومن خلال Fast-Code، سخّرنا هذه التقنيات لنقدّم لك{' '}
              <span className="bg-gradient-to-l from-amber-300 to-emerald-300 bg-clip-text font-bold text-transparent">
                أقل الأسعار في السوق
              </span>
              ، وبجودة احترافية لا تقبل المساومة.
            </p>
            <BorderBeam
              size={75}
              duration={8}
              delay={0}
              initialOffset={0}
              borderWidth={1.5}
              colorFrom="#a855f7"
              colorTo="#22d3ee"
            />
          </motion.article>

          {/* الفقرة 3 (اليسار): القيمة */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mission-article-card relative flex h-full flex-col gap-2.5 sm:gap-3.5 rounded-xl sm:rounded-2xl border border-cyan-500/20 bg-[#101018]/85 p-4 sm:p-5 lg:p-5.5 backdrop-blur-xl shadow-[0_0_24px_-6px_rgba(34,211,238,0.18)] transition-colors hover:border-cyan-400/40 overflow-hidden break-words [word-wrap:break-word]"
          >
            <div className="flex items-center justify-between">
              <span className="font-kufi text-xs sm:text-sm font-bold text-cyan-300">
                03. القيمة المستدامة
              </span>
              <motion.div
                whileHover={{ scale: 1.08 }}
                className="flex size-7 sm:size-8 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300 shrink-0"
              >
                <TrendingUp className="size-3.5 sm:size-4" />
              </motion.div>
            </div>
            <p className="font-cairo text-xs sm:text-[13px] lg:text-sm leading-relaxed sm:leading-[1.7] font-medium text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] break-words [word-wrap:break-word]">
              موقعك الإلكتروني هو نقطة جذب زبائنك؛ يعرض منتجاتك، ويستقبل الطلبات
              والحجوزات{' '}
              <span
                dir="ltr"
                className="inline-flex items-center gap-1 bg-gradient-to-l from-cyan-300 to-blue-300 bg-clip-text font-kufi font-extrabold text-transparent"
              >
                24/7
              </span>
              ، ويوفر عليك تكاليف إدارة صفحات التواصل الاجتماعي.
            </p>
            <div className="mt-auto flex items-center gap-2 pt-1 text-[10px] sm:text-[11px] text-cyan-200/90 font-medium">
              <Clock className="size-3 shrink-0 text-cyan-400" />
              <span>جاهز لاستقبال طلبات عملائك طوال اليوم</span>
            </div>
            <BorderBeam
              size={75}
              duration={8}
              delay={0}
              initialOffset={0}
              borderWidth={1.5}
              colorFrom="#22d3ee"
              colorTo="#10b981"
            />
          </motion.article>
        </div>

        {/* 3. زر الإجراء الرئيسي (CTA) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          className="flex flex-col items-center justify-center pt-2 sm:pt-4"
        >
          <button
            onClick={onContactClick}
            className="group relative inline-flex h-11 sm:h-12 min-w-[200px] sm:min-w-[220px] cursor-pointer items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-xl bg-gradient-to-l from-purple-600 via-blue-600 to-cyan-500 px-7 sm:px-8 font-kufi text-xs sm:text-sm font-bold text-white shadow-xl shadow-purple-900/35 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-shiny-text bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.28),transparent)] bg-[length:200%_100%] [--shiny-width:140px]"
            />
            <span className="relative z-10">اطلب مشروعك الآن</span>
            <ArrowLeft className="relative z-10 size-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <BorderBeam
              size={80}
              duration={5}
              colorFrom="#a855f7"
              colorTo="#22d3ee"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
