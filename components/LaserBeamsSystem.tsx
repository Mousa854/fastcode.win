'use client';

import React from 'react';

// ============================================================================
// 1. إطار الأورا المحيط بالقسم بالكامل (Grand Perimeter Laser Frame)
//    مستوحى بدقة متناهية من خط الإطار الخارجي الأحمر المرسوم بالصورة
//    سرعات بطيئة وبطيئة جداً (20s - 28s) تمنح فخامة وهدوء بصري غير مشتت
// ============================================================================
export function GrandPerimeterLaserFrame() {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-6 -inset-y-8 z-0 overflow-visible"
    >
      <svg
        viewBox="0 0 1280 880"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="size-full select-none"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="grandPerimeterGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blurDeep" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blurSharp" />
            <feMerge>
              <feMergeNode in="blurDeep" />
              <feMergeNode in="blurSharp" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="perimeterGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="28%" stopColor="#A855F7" />
            <stop offset="55%" stopColor="#EC4899" />
            <stop offset="80%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#00FFA3" />
          </linearGradient>

          <linearGradient id="perimeterGrad2" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="35%" stopColor="#00F0FF" />
            <stop offset="70%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#00FFA3" />
          </linearGradient>
        </defs>

        {/* المسار الهيكلي المحيط بالكامل (The Continuous Framing Loop) */}
        {/* يبدأ من الأعلى، يلتف حول الجناح الأيمن، يمر أسفل الكروت بتموج، ثم الجناح الأيسر، ويعود للأعلى */}
        <path
          id="grandPerimeterPath"
          d="M 640 55 C 840 40 1060 55 1160 85 C 1230 180 1195 320 1235 440 C 1190 560 1230 680 1160 760 C 1040 810 820 780 640 805 C 460 780 240 810 120 760 C 50 680 90 560 45 440 C 85 320 50 180 120 85 C 220 55 440 40 640 55 Z"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="1.2"
          strokeDasharray="4 8"
        />

        {/* 1. هالة ضوئية متسعة هادئة تتنفس ببطء شديد */}
        <path
          d="M 640 55 C 840 40 1060 55 1160 85 C 1230 180 1195 320 1235 440 C 1190 560 1230 680 1160 760 C 1040 810 820 780 640 805 C 460 780 240 810 120 760 C 50 680 90 560 45 440 C 85 320 50 180 120 85 C 220 55 440 40 640 55 Z"
          stroke="url(#perimeterGrad1)"
          strokeWidth="12"
          opacity="0.16"
          filter="url(#grandPerimeterGlow)"
          className="animate-laser-breath-slow"
        />

        {/* 2. تيار الليزر النيوني الرئيسي فائق الهدوء والبطء (24s - Very Slow) */}
        <path
          d="M 640 55 C 840 40 1060 55 1160 85 C 1230 180 1195 320 1235 440 C 1190 560 1230 680 1160 760 C 1040 810 820 780 640 805 C 460 780 240 810 120 760 C 50 680 90 560 45 440 C 85 320 50 180 120 85 C 220 55 440 40 640 55 Z"
          stroke="url(#perimeterGrad1)"
          strokeWidth="3.2"
          strokeLinecap="round"
          filter="url(#grandPerimeterGlow)"
          className="animate-perimeter-laser-slow"
        />

        {/* 3. تيار نيون عكسي بطيء جداً متناغم (28s - Very Slow) */}
        <path
          d="M 640 55 C 840 40 1060 55 1160 85 C 1230 180 1195 320 1235 440 C 1190 560 1230 680 1160 760 C 1040 810 820 780 640 805 C 460 780 240 810 120 760 C 50 680 90 560 45 440 C 85 320 50 180 120 85 C 220 55 440 40 640 55 Z"
          stroke="url(#perimeterGrad2)"
          strokeWidth="2.2"
          strokeLinecap="round"
          filter="url(#grandPerimeterGlow)"
          className="animate-perimeter-laser-counterslow"
        />

        {/* 4. نواة ناصعة البياض خفيفة تتدفق ببطء (20s - Slow) */}
        <path
          d="M 640 55 C 840 40 1060 55 1160 85 C 1230 180 1195 320 1235 440 C 1190 560 1230 680 1160 760 C 1040 810 820 780 640 805 C 460 780 240 810 120 760 C 50 680 90 560 45 440 C 85 320 50 180 120 85 C 220 55 440 40 640 55 Z"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.85"
          className="animate-perimeter-laser-core"
        />
      </svg>
    </div>
  );
}

// ============================================================================
// 2. الشعاع التوافقي الأوسط المنساب بين صفوف الكروت (Center Harmonic Laser Stream)
//    المسار المتموج الأنيق المرسوم عبر المنتصف بالصورة ليربط بين الكروت بسلاسة تامة
//    توزيع السرعات: 90% بطيء (18s-24s)، مع نبضة متوسطة (12s)، ولمسة سريعة (6.5s)
// ============================================================================
export function CenterHarmonicLaserStream() {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className="pointer-events-none relative w-full my-6 lg:my-8 overflow-visible z-10"
    >
      <svg
        viewBox="0 0 1300 95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-14 sm:h-20 select-none"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="centerStreamGlow" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blurMain" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blurCore" />
            <feMerge>
              <feMergeNode in="blurMain" />
              <feMergeNode in="blurCore" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="centerGradPrimary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="35%" stopColor="#A855F7" />
            <stop offset="70%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#00FFA3" />
          </linearGradient>

          <linearGradient id="centerGradSecondary" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#00F0FF" />
          </linearGradient>
        </defs>

        {/* خط توجيه هندسي فائق الرقة والخفوت */}
        <path
          d="M 15 48 C 180 18 310 78 470 38 C 610 2 750 88 910 35 C 1050 -2 1170 72 1285 45"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* 1. هالة نيون عريضة تتلاشى بنعومة فائقة */}
        <path
          d="M 15 48 C 180 18 310 78 470 38 C 610 2 750 88 910 35 C 1050 -2 1170 72 1285 45"
          stroke="url(#centerGradPrimary)"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.22"
          filter="url(#centerStreamGlow)"
        />

        {/* 2. التيار الرئيسي البطيء المتناغم (18s - Slow, 90% tier) */}
        <path
          d="M 15 48 C 180 18 310 78 470 38 C 610 2 750 88 910 35 C 1050 -2 1170 72 1285 45"
          stroke="url(#centerGradPrimary)"
          strokeWidth="3.2"
          strokeLinecap="round"
          filter="url(#centerStreamGlow)"
          className="animate-center-laser-slow"
        />

        {/* 3. تيار خلفي ناعم بطيء جداً يتقاطع مع الرئيسي (24s - Very Slow, 90% tier) */}
        <path
          d="M 25 58 C 190 75 330 18 490 62 C 630 88 770 12 930 65 C 1070 95 1180 20 1275 52"
          stroke="url(#centerGradSecondary)"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.65"
          filter="url(#centerStreamGlow)"
          className="animate-center-laser-counterslow"
        />

        {/* 4. نبضة وسطية متوازنة لكسر الرتابة (12s - Medium, ~8% tier) */}
        <path
          d="M 15 48 C 180 18 310 78 470 38 C 610 2 750 88 910 35 C 1050 -2 1170 72 1285 45"
          stroke="#ffffff"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.8"
          className="animate-center-laser-accent"
        />

        {/* 5. ومضة ضوئية سريعة نادرة وأنيقة (6.5s - Fast accent, ~2% tier) */}
        <path
          d="M 25 58 C 190 75 330 18 490 62 C 630 88 770 12 930 65 C 1070 95 1180 20 1275 52"
          stroke="#00F0FF"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.9"
          className="animate-center-laser-spark"
        />
      </svg>
    </div>
  );
}
