'use client';

import React from 'react';
import Image from 'next/image';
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
        <div className="grid grid-cols-1 gap-9 border-b border-white/[0.08] pb-9 text-right sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Brand & Key Pages */}
          <div className="space-y-3.5">
            <Link
              href="/"
              className="group inline-flex min-h-[44px] items-center gap-2.5 select-none"
              aria-label="fastcode.win"
            >
              <Image
                src="/assets/fastcode-logo.webp"
                alt="شعار fastcode.win"
                width={256}
                height={247}
                loading="lazy"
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
            <nav aria-label="روابط الدليل والمشاريع" className="flex flex-col gap-1 pt-1 text-xs text-zinc-300">
              <Link
                href="/blog/web-design-companies-syria"
                className="inline-flex min-h-[44px] items-center py-1 transition-colors hover:text-cyan-300 sm:min-h-0 sm:py-1.5"
              >
                دليل شركات تصميم المواقع في سوريا
              </Link>
              <Link
                href="/projects/mustaqbal-academy"
                className="inline-flex min-h-[44px] items-center py-1 transition-colors hover:text-cyan-300 sm:min-h-0 sm:py-1.5"
              >
                معاينة مشروع أكاديمية المستقبل
              </Link>
              <a
                href="#faq"
                className="inline-flex min-h-[44px] items-center py-1 transition-colors hover:text-cyan-300 sm:min-h-0 sm:py-1.5"
              >
                الأسئلة الشائعة حول تصميم المواقع
              </a>
            </nav>
          </div>

          {/* Column 2: Services */}
          <nav aria-label="خدمات Fast-Code" className="space-y-3">
            <h2 className="font-kufi text-xs font-bold text-cyan-300 sm:text-sm">
              الخدمات والحلول التقنية
            </h2>
            <ul className="space-y-1 text-xs text-zinc-300 sm:space-y-2">
              {SERVICE_LINKS.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="inline-flex min-h-[44px] items-center py-1 transition-colors hover:text-white sm:min-h-0 sm:py-0.5"
                  >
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
            <ul className="flex flex-wrap gap-2 font-tajawal text-xs text-zinc-300 sm:gap-1.5">
              {DAMASCUS_AREAS.map((area) => (
                <li key={area}>
                  <Link
                    href="/#coverage"
                    className="inline-flex min-h-[38px] items-center rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 transition-colors hover:border-purple-400/40 hover:text-white sm:min-h-0 sm:rounded-md sm:px-2 sm:py-1"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Syrian Governorates */}
          <nav aria-label="المحافظات السورية" className="space-y-3">
            <h2 className="font-kufi text-xs font-bold text-emerald-300 sm:text-sm">
              نطاق الخدمة في المحافظات السورية
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-zinc-300 sm:gap-y-1.5">
              {SYRIA_GOVERNORATES.map((gov) => (
                <li key={gov}>
                  <Link
                    href="/#coverage"
                    className="inline-flex min-h-[44px] w-full items-center py-1 transition-colors hover:text-white sm:min-h-0 sm:py-0.5"
                  >
                    {gov}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Utility Row */}
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          <nav
            aria-label="روابط التذييل"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-zinc-300 sm:gap-6"
          >
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center px-2 transition-colors hover:text-cyan-300 sm:min-h-0 sm:px-0"
            >
              الرئيسية
            </a>
            <a
              href="#mission"
              className="inline-flex min-h-[44px] items-center px-2 transition-colors hover:text-cyan-300 sm:min-h-0 sm:px-0"
            >
              رسالتنا ورؤيتنا
            </a>
            <a
              href="#showcase"
              className="inline-flex min-h-[44px] items-center px-2 transition-colors hover:text-cyan-300 sm:min-h-0 sm:px-0"
            >
              استعراض المشاريع
            </a>
            <a
              href="#coverage"
              className="inline-flex min-h-[44px] items-center px-2 transition-colors hover:text-cyan-300 sm:min-h-0 sm:px-0"
            >
              نطاق خدماتنا
            </a>
            <a
              href="#faq"
              className="inline-flex min-h-[44px] items-center px-2 transition-colors hover:text-cyan-300 sm:min-h-0 sm:px-0"
            >
              الأسئلة الشائعة
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center px-2 transition-colors hover:text-cyan-300 sm:min-h-0 sm:px-0"
            >
              تواصل معي
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <span dir="ltr" className="font-mono text-[11px] text-zinc-400">
              © {new Date().getFullYear()} fastcode.win
            </span>
            <button
              onClick={scrollToTop}
              className="inline-flex size-11 min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl bg-white/5 text-white transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-purple-400"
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
