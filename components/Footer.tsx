'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUp } from 'lucide-react';
import { FooterSkeleton } from '@/components/SectionSkeletons';

interface FooterProps {
  isLoading?: boolean;
}

export default function Footer({ isLoading = false }: FooterProps = {}) {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  if (isLoading) {
    return <FooterSkeleton />;
  }

  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#070708] px-4 py-5 sm:py-6 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-purple-500/35 to-transparent" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
        {/* Brand & Slogan */}
        <div className="flex flex-col items-center gap-2.5 text-center sm:flex-row sm:text-right">
          <a
            href="https://fastcode.win"
            className="group inline-flex min-h-[44px] items-center gap-2 select-none"
            aria-label="fastcode.win"
          >
            <Image
              src="/assets/fastcode-logo.webp"
              alt="شعار fastcode.win"
              width={256}
              height={247}
              loading="lazy"
              decoding="async"
              className="h-8 sm:h-9 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-mono text-sm sm:text-base font-bold text-white transition-colors group-hover:text-cyan-300 tracking-tight">
              fastcode.win
            </span>
          </a>
          <span className="hidden text-white/40 sm:inline" aria-hidden="true">
            ·
          </span>
          <p className="font-cairo text-xs text-zinc-300 font-medium">
            تصميم وبرمجة المواقع — حيث تلتقي السرعة والجمال.
          </p>
        </div>

        {/* Quick Nav Links */}
        <nav
          aria-label="روابط التذييل"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-zinc-300 font-medium sm:gap-6"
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
            href="#contact"
            className="inline-flex min-h-[44px] items-center px-2 transition-colors hover:text-cyan-300 sm:min-h-0 sm:px-0"
          >
            تواصل معي
          </a>
        </nav>

        {/* Copyright & Scroll To Top Button */}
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
    </footer>
  );
}
