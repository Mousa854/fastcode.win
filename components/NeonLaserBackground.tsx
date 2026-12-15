'use client';

import React from 'react';

export default function NeonLaserBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden bg-[#000000]"
    >
      <svg
        viewBox="0 0 1600 1280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full select-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="bgAmbientLaserGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blurWide" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blurTight" />
            <feMerge>
              <feMergeNode in="blurWide" />
              <feMergeNode in="blurTight" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradients */}
          <linearGradient id="bg-laser-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="45%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>

          <linearGradient id="bg-laser-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#00FFA3" />
          </linearGradient>

          {/* Radial Ambient Backlight Halos */}
          <radialGradient id="bg-radial-topright" cx="80%" cy="18%" r="40%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.12" />
            <stop offset="60%" stopColor="#EC4899" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="bg-radial-bottomleft" cx="20%" cy="85%" r="42%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.10" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <style>{`
            @keyframes bgLaserDrift1 {
              0% {
                stroke-dashoffset: 2400;
              }
              100% {
                stroke-dashoffset: 0;
              }
            }
            @keyframes bgLaserDrift2 {
              0% {
                stroke-dashoffset: 0;
              }
              100% {
                stroke-dashoffset: 2400;
              }
            }
            /* سرعات بطيئة جداً وهادئة تماشياً مع طلب المستخدم (90% بطيء وبطيء جداً) */
            .bg-laser-drift-slow-1 {
              stroke-dasharray: 450 1950;
              animation: bgLaserDrift1 26s ease-in-out infinite;
            }
            .bg-laser-drift-slow-2 {
              stroke-dasharray: 400 2000;
              animation: bgLaserDrift2 30s ease-in-out infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .bg-laser-drift-slow-1,
              .bg-laser-drift-slow-2 {
                animation: none !important;
                stroke-dasharray: none !important;
                stroke-dashoffset: 0 !important;
                opacity: 0.2 !important;
              }
            }
          `}</style>
        </defs>

        {/* خلفية سوداء نقية */}
        <rect width="1600" height="1280" fill="#000000" />

        {/* حقول الإضاءة المحيطية الناعمة */}
        <rect width="1600" height="1280" fill="url(#bg-radial-topright)" />
        <rect width="1600" height="1280" fill="url(#bg-radial-bottomleft)" />

        {/* شبكة هندسية خلفية بالغة الخفوت */}
        <g opacity="0.03" stroke="#ffffff" strokeWidth="1">
          <line x1="0" y1="320" x2="1600" y2="320" strokeDasharray="4 8" />
          <line x1="0" y1="640" x2="1600" y2="640" strokeDasharray="4 8" />
          <line x1="0" y1="960" x2="1600" y2="960" strokeDasharray="4 8" />
          <line x1="400" y1="0" x2="400" y2="1280" strokeDasharray="4 8" />
          <line x1="800" y1="0" x2="800" y2="1280" strokeDasharray="4 8" />
          <line x1="1200" y1="0" x2="1200" y2="1280" strokeDasharray="4 8" />
        </g>

        {/* مسار ليزري جانبي علوي بطيء وهادئ للغاية (26s) */}
        <g id="bg-stream-upper">
          <path
            d="M 200,-50 C 520,140 880,40 1240,210 C 1460,310 1580,240 1660,180"
            stroke="url(#bg-laser-grad-1)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.28"
            filter="url(#bgAmbientLaserGlow)"
            className="bg-laser-drift-slow-1"
          />
        </g>

        {/* مسار ليزري جانبي سفلي بطيء وهادئ للغاية (30s) */}
        <g id="bg-stream-lower">
          <path
            d="M -60,940 C 260,820 620,1040 1020,910 C 1320,800 1520,980 1680,880"
            stroke="url(#bg-laser-grad-2)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.25"
            filter="url(#bgAmbientLaserGlow)"
            className="bg-laser-drift-slow-2"
          />
        </g>
      </svg>
    </div>
  );
}
