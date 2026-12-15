'use client';

import React from 'react';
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
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#070708] px-4 py-4 sm:py-5 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-purple-500/35 to-transparent" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:gap-5 md:flex-row">
        {/* Brand & Slogan */}
        <div className="flex flex-col items-center gap-2.5 text-center sm:flex-row sm:text-right">
          <a
            href="https://fastcode.win"
            className="group flex items-center gap-2 select-none"
            aria-label="fastcode.win"
          >
            <div className="relative flex size-7 sm:size-8 shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className="flex size-7 sm:size-8 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 font-kufi text-[11px] font-extrabold text-white shadow-sm transition-transform duration-200 group-hover:scale-105 select-none"
              >
                FC
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/fastcode-logo.png"
                alt="شعار fastcode.win"
                width={877}
                height={845}
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="absolute inset-0 size-full object-contain drop-shadow-[0_2px_8px_rgba(59,130,246,0.35)] transition-transform duration-200 group-hover:scale-105"
              />
            </div>
            <span className="font-mono text-sm sm:text-base font-bold text-white transition-colors group-hover:text-cyan-300 tracking-tight">
              fastcode.win
            </span>
          </a>
          <span className="hidden text-white/40 sm:inline">·</span>
          <p className="font-cairo text-xs text-zinc-300 font-medium">
            تصميم وبرمجة المواقع — حيث تلتقي السرعة والجمال.
          </p>
        </div>

        {/* Quick Nav Links */}
        <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-zinc-300 font-medium">
          <a href="#top" className="transition-colors hover:text-cyan-300">
            الرئيسية
          </a>
          <a href="#mission" className="transition-colors hover:text-cyan-300">
            رسالتنا ورؤيتنا
          </a>
          <a href="#showcase" className="transition-colors hover:text-cyan-300">
            استعراض المشاريع
          </a>
          <a href="#contact" className="transition-colors hover:text-cyan-300">
            تواصل معي
          </a>
        </nav>

        {/* Scroll To Top Button */}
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
    </footer>
  );
}
