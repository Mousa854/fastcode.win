'use client';

import React from 'react';

/**
 * PerspectiveLaserBackground
 *
 * خلفية ليزرية هادئة وراقية لقسم الرؤية والرسالة:
 * - هالات لونية خافتة وناعمة (تركوازي هادئ يساراً وأرجواني داكن يميناً) تبقى في الخلفية بهدوء دون تشتيت العين
 * - خيوط ضوئية دقيقة جداً ومنخفضة التوهج تبتعد عن منطقة النصوص والبطاقات
 * - قناع تعتيم مركزي ناعم يضمن بقاء النصوص والبطاقات على خلفية نقية وعميقة بدون ضوضاء بصرية
 * - حركة تنفس بطيئة وسلسة (من 15% إلى 35% كحد أقصى) لراحة تامة للعين
 */
export default function PerspectiveLaserBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden bg-[#020206]"
    >
      <svg
        viewBox="0 0 1920 1080"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full select-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* تمويه ناعم وهادئ للهالات المحيطية بدون بقع ساطعة */}
          <filter id="perspAmbientGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="65" />
          </filter>

          {/* تمويه خفيف جداً للخيوط المنظورية */}
          <filter id="perspRaySoft" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="soft" />
            <feMerge>
              <feMergeNode in="soft" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* تدرجات خافتة جداً للأشعة اليسرى (Cyan خافت) */}
          <linearGradient id="grad-cyan-subtle" x1="50%" y1="52%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0" />
            <stop offset="30%" stopColor="#22D3EE" stopOpacity="0.16" />
            <stop offset="80%" stopColor="#0284C7" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>

          {/* تدرجات خافتة جداً للأشعة اليمنى (Purple / Magenta خافت) */}
          <linearGradient id="grad-magenta-subtle" x1="50%" y1="52%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0" />
            <stop offset="30%" stopColor="#C084FC" stopOpacity="0.16" />
            <stop offset="80%" stopColor="#9333EA" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>

          {/* هالة يسار هادئة وخافتة بعيداً عن المركز */}
          <radialGradient id="radial-left-cyan-soft" cx="12%" cy="48%" r="44%">
            <stop offset="0%" stopColor="#0891B2" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#0E7490" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* هالة يمين هادئة وخافتة بعيداً عن المركز */}
          <radialGradient id="radial-right-magenta-soft" cx="88%" cy="48%" r="44%">
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#7E22CE" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* قناع تعتيم مركزي يضمن نقاء الخلفية خلف العناوين والبطاقات */}
          <radialGradient id="center-calm-mask" cx="50%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.72" />
            <stop offset="60%" stopColor="#000000" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <style>{`
            @keyframes calmBreathLeft {
              0%, 100% {
                opacity: 0.16;
              }
              50% {
                opacity: 0.34;
              }
            }

            @keyframes calmBreathRight {
              0%, 100% {
                opacity: 0.18;
              }
              50% {
                opacity: 0.32;
              }
            }

            @keyframes subtleRayFlow {
              0% {
                stroke-dashoffset: 2400;
              }
              100% {
                stroke-dashoffset: 0;
              }
            }

            @keyframes subtleRayFlowReverse {
              0% {
                stroke-dashoffset: 0;
              }
              100% {
                stroke-dashoffset: 2400;
              }
            }

            .calm-halo-left {
              animation: calmBreathLeft 14s ease-in-out infinite;
              will-change: opacity;
            }

            .calm-halo-right {
              animation: calmBreathRight 16s ease-in-out infinite;
              will-change: opacity;
            }

            .subtle-ray-cyan {
              stroke-dasharray: 280 1400;
              animation: subtleRayFlow 24s ease-in-out infinite;
            }

            .subtle-ray-magenta {
              stroke-dasharray: 280 1400;
              animation: subtleRayFlowReverse 26s ease-in-out infinite;
            }

            @media (prefers-reduced-motion: reduce) {
              .calm-halo-left,
              .calm-halo-right,
              .subtle-ray-cyan,
              .subtle-ray-magenta {
                animation: none !important;
                stroke-dasharray: none !important;
                stroke-dashoffset: 0 !important;
                opacity: 0.22 !important;
              }
            }
          `}</style>
        </defs>

        {/* قاعدة داكنة صافية */}
        <rect width="1920" height="1080" fill="#020206" />

        {/* هالات محيطية خافتة جداً على الأطراف البعيدة */}
        <g className="calm-halo-left" filter="url(#perspAmbientGlow)">
          <rect x="0" y="0" width="1920" height="1080" fill="url(#radial-left-cyan-soft)" />
        </g>

        <g className="calm-halo-right" filter="url(#perspAmbientGlow)">
          <rect x="0" y="0" width="1920" height="1080" fill="url(#radial-right-magenta-soft)" />
        </g>

        {/* خيوط منظور دقيقة وهادئة جداً */}
        <g className="calm-halo-left" opacity="0.55">
          <path
            d="M 960 540 L -140 80"
            stroke="url(#grad-cyan-subtle)"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#perspRaySoft)"
            className="subtle-ray-cyan"
          />
          <path
            d="M 960 540 L -140 880"
            stroke="url(#grad-cyan-subtle)"
            strokeWidth="1.5"
            strokeLinecap="round"
            filter="url(#perspRaySoft)"
            className="subtle-ray-cyan"
          />
        </g>

        <g className="calm-halo-right" opacity="0.55">
          <path
            d="M 960 540 L 2060 80"
            stroke="url(#grad-magenta-subtle)"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#perspRaySoft)"
            className="subtle-ray-magenta"
          />
          <path
            d="M 960 540 L 2060 880"
            stroke="url(#grad-magenta-subtle)"
            strokeWidth="1.5"
            strokeLinecap="round"
            filter="url(#perspRaySoft)"
            className="subtle-ray-magenta"
          />
        </g>

        {/* قناع تعتيم مركزي ناعم يحمي نقاء العناوين والبطاقات */}
        <rect x="0" y="0" width="1920" height="1080" fill="url(#center-calm-mask)" />
      </svg>
    </div>
  );
}
