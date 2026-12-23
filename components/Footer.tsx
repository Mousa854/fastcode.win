'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { FooterSkeleton } from '@/components/SectionSkeletons';
import { SYRIA_GOVERNORATES } from '@/lib/seo-data';

interface FooterProps {
  isLoading?: boolean;
}

const SERVICE_LINKS = [
  { label: 'تصميم مواقع إلكترونية وتعريفية', href: '/#services-syria' },
  { label: 'إنشاء متاجر إلكترونية ومنصات LMS', href: '/#services-syria' },
  { label: 'تطوير تطبيقات ويب وذكاء اصطناعي', href: '/#services-syria' },
  { label: 'حجز دومين (.sy) واستضافة وVPS', href: '/#services-syria' },
  { label: 'تحسين السرعة والسيو (SEO) والصيانة', href: '/#services-syria' },
];

const DAMASCUS_AREAS = [
  'المزة',
  'المالكي',
  'أبو رمانة',
  'الشعلان',
  'الحمرا',
  'الصالحية',
  'البحصة',
  'كفرسوسة',
  'البرامكة',
  'باب توما',
  'القصاع',
  'العباسيين',
  'العدوي',
  'المزرعة',
  'ركن الدين',
  'الميدان',
  'مشروع دمر',
  'جرمانا',
  'صحنايا',
  'قدسيا',
  'التل',
  'دوما',
  'داريا',
  'الزبداني',
];

export default function Footer({ isLoading = false }: FooterProps = {}) {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  if (isLoading) {
    return <FooterSkeleton />;
  }

  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#070708] px-4 py-10 sm:py-12 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-purple-500/35 to-transparent" />

      <div className="relative mx-auto max-w-7xl space-y-8">
        {/* Structured SEO Footer Columns */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/[0.08] pb-8 text-right sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Key Pages */}
          <div className="space-y-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 select-none"
              aria-label="fastcode.win"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/fastcode-logo.png"
                alt="شعار fastcode.win"
                width={877}
                height={845}
                decoding="async"
                className="h-9 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-mono text-base font-bold tracking-tight text-white transition-colors group-hover:text-cyan-300">
                fastcode.win
              </span>
            </Link>
            <p className="font-tajawal text-xs leading-6 text-zinc-400">
              استوديو Fast-Code لتصميم وبرمجة المواقع السريعة، المتاجر الإلكترونية، وتطبيقات
              الذكاء الاصطناعي في دمشق وكافة المحافظات السورية.
            </p>
            <nav aria-label="روابط الدليل والمشاريع" className="flex flex-col gap-1.5 pt-1 text-xs text-zinc-300">
              <Link href="/blog/web-design-companies-syria" className="transition-colors hover:text-cyan-300">
                دليل شركات تصميم المواقع في سوريا
              </Link>
              <Link href="/projects/mustaqbal-academy" className="transition-colors hover:text-cyan-300">
                معاينة مشروع أكاديمية المستقبل
              </Link>
              <a href="#faq" className="transition-colors hover:text-cyan-300">
                الأسئلة الشائعة حول تصميم المواقع
              </a>
            </nav>
          </div>

          {/* Column 2: Services */}
          <nav aria-label="خدمات Fast-Code" className="space-y-3">
            <h2 className="font-kufi text-xs font-bold text-cyan-300 sm:text-sm">
              الخدمات والحلول التقنية
            </h2>
            <ul className="space-y-2 text-xs text-zinc-300">
              {SERVICE_LINKS.map((service) => (
                <li key={service.label}>
                  <Link href={service.href} className="transition-colors hover:text-white">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Damascus & Rif Dimashq */}
          <nav aria-label="نطاق الخدمة في دمشق وريفها" className="space-y-3">
            <h2 className="font-kufi text-xs font-bold text-purple-300 sm:text-sm">
              دمشق وريف دمشق
            </h2>
            <p className="font-tajawal text-xs leading-7 text-zinc-400">
              {DAMASCUS_AREAS.map((area, idx) => (
                <React.Fragment key={area}>
                  <Link href="/#coverage" className="transition-colors hover:text-zinc-100">
                    {area}
                  </Link>
                  {idx < DAMASCUS_AREAS.length - 1 ? ' · ' : ''}
                </React.Fragment>
              ))}
            </p>
          </nav>

          {/* Column 4: Syrian Governorates */}
          <nav aria-label="المحافظات السورية" className="space-y-3">
            <h2 className="font-kufi text-xs font-bold text-emerald-300 sm:text-sm">
              نطاق الخدمة في المحافظات السورية
            </h2>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-zinc-300">
              {SYRIA_GOVERNORATES.map((gov) => (
                <li key={gov}>
                  <Link href="/#coverage" className="transition-colors hover:text-white">
                    {gov}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Utility Row */}
        <div className="flex flex-col items-center justify-between gap-4 sm:gap-5 md:flex-row">
          <nav aria-label="روابط التذييل" className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-zinc-300 font-medium">
            <a href="#top" className="transition-colors hover:text-cyan-300">
              الرئيسية
            </a>
            <a href="#mission" className="transition-colors hover:text-cyan-300">
              رسالتنا ورؤيتنا
            </a>
            <a href="#showcase" className="transition-colors hover:text-cyan-300">
              استعراض المشاريع
            </a>
            <a href="#coverage" className="transition-colors hover:text-cyan-300">
              نطاق خدماتنا
            </a>
            <a href="#faq" className="transition-colors hover:text-cyan-300">
              الأسئلة الشائعة
            </a>
            <a href="#contact" className="transition-colors hover:text-cyan-300">
              تواصل معي
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <span dir="ltr" className="font-mono text-[11px] text-zinc-400">
              © {new Date().getFullYear()} fastcode.win
            </span>
            <button
              onClick={scrollToTop}
              className="cursor-pointer rounded-lg bg-white/5 p-2 text-white transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-purple-400"
              aria-label="العودة لأعلى الصفحة"
              title="العودة لأعلى الصفحة"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
