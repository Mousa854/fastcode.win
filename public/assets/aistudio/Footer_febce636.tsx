'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { AuroraText } from '@/components/magic/aurora-text';

export default function Footer() {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#070708] px-4 py-12 text-zinc-400 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-purple-500/40 to-transparent" />

      {/* كلمة العلامة العملاقة */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-8 flex justify-center opacity-[0.06]"
      >
        <AuroraText
          speed={0.5}
          colors={['#a855f7', '#22d3ee', '#a855f7']}
          className="whitespace-nowrap font-kufi text-[15vw] font-extrabold leading-none"
        >
          FAST-CODE
        </AuroraText>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        {/* Brand & Slogan */}
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-right">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 text-xs font-bold text-white shadow-sm">
              FC
            </span>
            <span className="font-kufi text-base font-bold text-white">
              Fast-Code
            </span>
          </div>
          <span className="hidden text-zinc-600 sm:inline">·</span>
          <p className="font-cairo text-xs text-zinc-400">
            تصميم وبرمجة المواقع وتطبيقات الذكاء الاصطناعي — حيث تلتقي السرعة والجمال.
          </p>
        </div>

        {/* Quick Nav Links */}
        <nav className="flex items-center gap-6 text-xs text-zinc-400">
          <a href="#top" className="transition-colors hover:text-white">
            الرئيسية
          </a>
          <a href="#showcase" className="transition-colors hover:text-white">
            استعراض النماذج
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            المشاريع
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            تواصل معي
          </a>
        </nav>

        {/* Scroll To Top Button */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] text-zinc-500">
            © {new Date().getFullYear()} Fast-Code.
          </span>
          <button
            onClick={scrollToTop}
            className="cursor-pointer rounded-xl bg-white/5 p-2.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-purple-400"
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
