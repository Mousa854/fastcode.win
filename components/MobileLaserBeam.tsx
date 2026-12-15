'use client';

import React from 'react';

export type BeamVariant = 'linear' | 'wave' | 'zigzag' | 'double-wave';
export type BeamColor = 'cyan-purple' | 'purple-cyan' | 'fuchsia-cyan' | 'cyan-emerald' | 'purple-fuchsia';
export type BeamDirection = 'normal' | 'reverse';

interface MobileLaserBeamProps {
  variant?: BeamVariant;
  color?: BeamColor;
  direction?: BeamDirection;
  className?: string;
  speedSeconds?: number;
  label?: string;
}

export default function MobileLaserBeam({
  variant = 'linear',
  color = 'cyan-purple',
  direction = 'normal',
  className = '',
  speedSeconds = 2.4,
  label,
}: MobileLaserBeamProps) {
  // Gradients for SVG & CSS
  const getGradientStops = () => {
    switch (color) {
      case 'cyan-purple':
        return {
          from: '#00F0FF',
          via: '#C084FC',
          to: '#A855F7',
          shadow: 'rgba(0, 240, 255, 0.9)',
          cssGrad: 'from-transparent via-cyan-400 via-purple-500 to-transparent',
        };
      case 'purple-cyan':
        return {
          from: '#A855F7',
          via: '#38BDF8',
          to: '#00F0FF',
          shadow: 'rgba(168, 85, 247, 0.9)',
          cssGrad: 'from-transparent via-purple-500 via-cyan-400 to-transparent',
        };
      case 'fuchsia-cyan':
        return {
          from: '#F43F5E',
          via: '#E879F9',
          to: '#00F0FF',
          shadow: 'rgba(244, 63, 94, 0.9)',
          cssGrad: 'from-transparent via-rose-500 via-fuchsia-400 to-cyan-400',
        };
      case 'cyan-emerald':
        return {
          from: '#00F0FF',
          via: '#2DD4BF',
          to: '#10B981',
          shadow: 'rgba(16, 185, 129, 0.9)',
          cssGrad: 'from-transparent via-cyan-400 via-emerald-400 to-transparent',
        };
      case 'purple-fuchsia':
      default:
        return {
          from: '#A855F7',
          via: '#F43F5E',
          to: '#EC4899',
          shadow: 'rgba(236, 72, 153, 0.9)',
          cssGrad: 'from-transparent via-purple-500 via-pink-500 to-transparent',
        };
    }
  };

  const grad = getGradientStops();
  const isReverse = direction === 'reverse';

  // 1. Sleek Linear Beam (شريط أفقي مستقيم متحرك مع توهج نيون)
  if (variant === 'linear') {
    return (
      <div
        role="presentation"
        aria-hidden="true"
        aria-label={label}
        className={`relative mx-auto w-full max-w-sm md:hidden my-2 overflow-hidden px-1 ${className}`}
      >
        <div className="relative h-[2.5px] w-full overflow-hidden rounded-full bg-white/[0.08]">
          {/* مسار خافت أساسي */}
          <div className="absolute inset-0 bg-white/[0.04]" />
          {/* الشعاع الملون المتحرك */}
          <div
            className={`absolute inset-y-0 h-full w-[45%] rounded-full bg-gradient-to-r ${grad.cssGrad} ${
              isReverse ? 'animate-neon-beam-horizontal-reverse' : 'animate-neon-beam-horizontal'
            }`}
            style={{
              boxShadow: `0 0 16px ${grad.shadow}, 0 0 30px ${grad.shadow}`,
              animationDuration: `${speedSeconds}s`,
            }}
          />
        </div>
      </div>
    );
  }

  // 2. Wave Beam (شعاع ليزري متموج بحسب حركة الخطوط الحمراء المنحنية)
  if (variant === 'wave') {
    return (
      <div
        role="presentation"
        aria-hidden="true"
        aria-label={label}
        className={`relative mx-auto w-full max-w-sm md:hidden my-1.5 overflow-hidden px-1 ${className}`}
      >
        <svg
          viewBox="0 0 340 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-full select-none"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id={`beamGlow-wave-${color}`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id={`grad-wave-${color}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={grad.from} stopOpacity="0.1" />
              <stop offset="40%" stopColor={grad.from} stopOpacity="0.95" />
              <stop offset="60%" stopColor={grad.via} stopOpacity="1" />
              <stop offset="85%" stopColor={grad.to} stopOpacity="0.95" />
              <stop offset="100%" stopColor={grad.to} stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* المسار الخافت الساكن */}
          <path
            d="M 5 12 Q 85 -2 170 12 T 335 12"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* الشعاع الملون المتحرك المتدفق على المنحنى */}
          <path
            d="M 5 12 Q 85 -2 170 12 T 335 12"
            stroke={`url(#grad-wave-${color})`}
            strokeWidth="2.8"
            strokeLinecap="round"
            filter={`url(#beamGlow-wave-${color})`}
            className={isReverse ? 'animate-laser-wave-reverse' : 'animate-laser-wave'}
            style={{ animationDuration: `${speedSeconds}s` }}
          />

          {/* النواة البيضاء الساطعة */}
          <path
            d="M 5 12 Q 85 -2 170 12 T 335 12"
            stroke="#ffffff"
            strokeWidth="1"
            strokeLinecap="round"
            className={isReverse ? 'animate-laser-wave-core-reverse' : 'animate-laser-wave-core'}
            style={{ animationDuration: `${speedSeconds}s`, opacity: 0.9 }}
          />
        </svg>
      </div>
    );
  }

  // 3. Double-Wave Beam (شعاع موجي مزدوج ساطع للفواصل الكبرى مثل الفاصل بين الأرقام والمقالات)
  if (variant === 'double-wave') {
    return (
      <div
        role="presentation"
        aria-hidden="true"
        aria-label={label}
        className={`relative mx-auto w-full max-w-sm md:hidden my-2 overflow-hidden px-1 ${className}`}
      >
        <svg
          viewBox="0 0 340 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5.5 w-full select-none"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id={`beamGlow-dw-${color}`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="blurWide" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="blurSharp" />
              <feMerge>
                <feMergeNode in="blurWide" />
                <feMergeNode in="blurSharp" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id={`grad-dw-${color}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={grad.from} stopOpacity="0.2" />
              <stop offset="35%" stopColor={grad.from} stopOpacity="1" />
              <stop offset="55%" stopColor={grad.via} stopOpacity="1" />
              <stop offset="80%" stopColor={grad.to} stopOpacity="1" />
              <stop offset="100%" stopColor={grad.to} stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* المسار 1 */}
          <path
            d="M 5 16 C 85 2 155 24 235 8 C 280 -1 310 14 335 14"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 5 16 C 85 2 155 24 235 8 C 280 -1 310 14 335 14"
            stroke={`url(#grad-dw-${color})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            filter={`url(#beamGlow-dw-${color})`}
            className={isReverse ? 'animate-laser-wave-reverse' : 'animate-laser-wave'}
            style={{ animationDuration: `${speedSeconds}s` }}
          />

          {/* المسار الموازي المتعاكس الخفيف */}
          <path
            d="M 10 9 C 90 22 165 4 245 19 C 290 27 315 12 335 18"
            stroke={`url(#grad-dw-${color})`}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
            className={isReverse ? 'animate-laser-wave' : 'animate-laser-wave-reverse'}
            style={{ animationDuration: `${speedSeconds + 0.6}s` }}
          />
        </svg>
      </div>
    );
  }

  // 4. Zigzag Beam (شعاع ليزري متعرج كما تم رسمه بدقة أسفل زر اطلب مشروعك الآن بالصورة 3)
  return (
    <div
      role="presentation"
      aria-hidden="true"
      aria-label={label}
      className={`relative mx-auto w-full max-w-sm md:hidden my-2 overflow-hidden px-1 ${className}`}
    >
      <svg
        viewBox="0 0 340 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-full select-none"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id={`beamGlow-zz-${color}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blurBig" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blurFine" />
            <feMerge>
              <feMergeNode in="blurBig" />
              <feMergeNode in="blurFine" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id={`grad-zz-${color}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="35%" stopColor="#A855F7" />
            <stop offset="70%" stopColor="#F43F5E" />
            <stop offset="100%" stopColor="#00FFA3" />
          </linearGradient>
        </defs>

        {/* المسار الزجزاجي الساكن الخفيف */}
        <path
          d="M 8 23 L 42 7 L 76 23 L 110 7 L 144 23 L 178 7 L 212 23 L 246 7 L 280 23 L 314 7 L 334 20"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* الشعاع الملون المتدفق السريع عبر الزجزاج */}
        <path
          d="M 8 23 L 42 7 L 76 23 L 110 7 L 144 23 L 178 7 L 212 23 L 246 7 L 280 23 L 314 7 L 334 20"
          stroke={`url(#grad-zz-${color})`}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#beamGlow-zz-${color})`}
          className={isReverse ? 'animate-laser-zigzag-reverse' : 'animate-laser-zigzag'}
          style={{ animationDuration: `${speedSeconds}s` }}
        />

        {/* النواة البيضاء الساطعة */}
        <path
          d="M 8 23 L 42 7 L 76 23 L 110 7 L 144 23 L 178 7 L 212 23 L 246 7 L 280 23 L 314 7 L 334 20"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={isReverse ? 'animate-laser-zigzag-core-reverse' : 'animate-laser-zigzag-core'}
          style={{ animationDuration: `${speedSeconds}s`, opacity: 0.95 }}
        />
      </svg>
    </div>
  );
}
