'use client';

import React from 'react';

export function NavbarSkeleton() {
  return (
    <header
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 py-2 sm:py-3.5"
    >
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between rounded-2xl border border-white/5 bg-[#0A0A0A]/80 px-3 sm:px-5 backdrop-blur-lg">
          <div className="flex items-center gap-2.5">
            <div className="skeleton-shimmer-dark size-10 sm:size-12 rounded-xl" />
            <div className="space-y-1.5">
              <div className="skeleton-shimmer-dark h-3.5 w-20 rounded-md" />
              <div className="skeleton-shimmer-dark hidden h-2 w-14 rounded sm:block" />
            </div>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <div className="skeleton-shimmer-dark h-3.5 w-14 rounded-md" />
            <div className="skeleton-shimmer-dark h-3.5 w-24 rounded-md" />
            <div className="skeleton-shimmer-dark h-3.5 w-28 rounded-md" />
            <div className="skeleton-shimmer-dark h-3.5 w-16 rounded-md" />
          </div>

          <div className="flex items-center gap-2">
            <div className="skeleton-shimmer-dark hidden h-9 w-32 rounded-xl lg:block" />
            <div className="skeleton-shimmer-dark size-9 rounded-xl md:hidden" />
          </div>
        </div>
      </div>
    </header>
  );
}

export function HeroSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="relative isolate flex min-h-[90vh] flex-col justify-start sm:justify-center overflow-hidden bg-[#0A0A0A] pb-14 pt-28 sm:pt-36 lg:pt-40"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center space-y-7 text-center">
          <div className="skeleton-shimmer-dark h-10 w-72 max-w-full rounded-full sm:w-96" />

          <div className="flex w-full flex-col items-center space-y-3">
            <div className="skeleton-shimmer-dark h-9 w-11/12 max-w-xl rounded-xl sm:h-12" />
            <div className="skeleton-shimmer-dark h-9 w-3/4 max-w-md rounded-xl sm:h-12" />
          </div>

          <div className="flex w-full max-w-xl flex-col items-center space-y-2">
            <div className="skeleton-shimmer-dark h-4 w-full rounded-md" />
            <div className="skeleton-shimmer-dark h-4 w-4/5 rounded-md" />
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <div className="skeleton-shimmer-dark h-12 w-full rounded-xl sm:w-52" />
            <div className="skeleton-shimmer-dark h-12 w-full rounded-xl sm:w-32" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <div className="skeleton-shimmer-dark h-4 w-32 rounded-md" />
            <div className="skeleton-shimmer-dark h-4 w-40 rounded-md" />
            <div className="skeleton-shimmer-dark h-4 w-36 rounded-md" />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 sm:mt-12 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 border-y border-white/[0.08] bg-white/[0.02] px-4 py-4">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="skeleton-shimmer-dark h-3.5 w-16 rounded-md sm:w-20"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function MissionVisionSkeleton({ sectionId = 'mission' }: { sectionId?: string }) {
  return (
    <section
      id={sectionId}
      aria-hidden="true"
      className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#000000] px-4 pt-7 pb-10 sm:px-8 sm:pt-10 sm:pb-16 lg:px-10 lg:pt-12 lg:pb-20 scroll-mt-[68px] sm:scroll-mt-[84px]"
    >
      <div className="relative z-10 mx-auto max-w-4xl lg:max-w-5xl space-y-5 sm:space-y-8 lg:space-y-9">
        {/* Header skeleton */}
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-2.5 text-center">
          <div className="skeleton-shimmer-dark h-3.5 w-48 rounded-md" />
          <div className="skeleton-shimmer-dark h-7 w-72 rounded-xl sm:h-9 sm:w-96" />
          <div className="skeleton-shimmer-dark h-7 w-56 rounded-xl sm:h-9 sm:w-72" />
        </div>

        {/* 3 metric cards skeleton */}
        <div className="grid grid-cols-1 gap-2.5 sm:gap-4 md:grid-cols-3 md:gap-7 lg:gap-8">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="rounded-xl sm:rounded-2xl border border-white/10 bg-[#101018]/90 px-3.5 py-3 md:p-5"
            >
              <div className="flex flex-row items-center gap-3.5 md:flex-col md:justify-center md:gap-2.5 md:text-center">
                <div className="skeleton-shimmer-dark size-10 shrink-0 rounded-xl" />
                <div className="flex flex-1 flex-col items-start gap-2 md:w-full md:items-center">
                  <div className="skeleton-shimmer-dark h-5 w-24 rounded-lg md:h-7" />
                  <div className="skeleton-shimmer-dark h-4 w-36 rounded-md" />
                  <div className="skeleton-shimmer-dark h-3 w-44 rounded-md" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3 article cards skeleton */}
        <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-8">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="flex flex-col gap-3 rounded-xl sm:rounded-2xl border border-white/10 bg-[#101018]/85 p-4 sm:p-5"
            >
              <div className="flex items-center justify-between">
                <div className="skeleton-shimmer-dark h-4 w-32 rounded-md" />
                <div className="skeleton-shimmer-dark size-8 rounded-xl" />
              </div>
              <div className="space-y-2">
                <div className="skeleton-shimmer-dark h-3.5 w-full rounded-md" />
                <div className="skeleton-shimmer-dark h-3.5 w-11/12 rounded-md" />
                <div className="skeleton-shimmer-dark h-3.5 w-4/5 rounded-md" />
              </div>
              <div className="mt-auto pt-2">
                <div className="skeleton-shimmer-dark h-3 w-40 rounded-md" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA skeleton */}
        <div className="flex justify-center pt-2 sm:pt-4">
          <div className="skeleton-shimmer-dark h-11 sm:h-12 w-[220px] rounded-xl" />
        </div>
      </div>
    </section>
  );
}

export function PortfolioCardSkeleton({ index }: { index?: number }) {
  return (
    <div
      key={index !== undefined ? `portfolio-skeleton-${index}` : undefined}
      aria-hidden="true"
      className="flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0E1017] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
    >
      {/* واجهة معاينة مصغرة تمهيدية تحاكي الهيرو */}
      <div className="relative flex min-h-[265px] w-full flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#0b0d13] p-3 select-none sm:h-[290px]">
        {/* شريط المتصفح العلوي المصغر */}
        <div className="flex h-7 shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#141722] -mx-3 -mt-3 mb-2 px-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-rose-400/50" />
            <span className="size-2 rounded-full bg-amber-400/50" />
            <span className="size-2 rounded-full bg-emerald-400/50" />
          </div>
          <div className="skeleton-shimmer-dark h-2.5 w-24 rounded" />
          <div className="skeleton-shimmer-dark h-2.5 w-14 rounded" />
        </div>

        {/* محتوى الهيرو التمهيدي */}
        <div className="my-auto flex flex-col items-center gap-2 py-3 text-center">
          <div className="skeleton-shimmer-dark h-4 w-32 rounded-full" />
          <div className="skeleton-shimmer-dark h-5 w-48 rounded-lg sm:w-56" />
          <div className="mt-1 flex items-center gap-2">
            <div className="skeleton-shimmer-dark h-6 w-24 rounded-full" />
            <div className="skeleton-shimmer-dark h-6 w-16 rounded-full" />
          </div>
        </div>

        {/* الشريط السفلي المصغر */}
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="skeleton-shimmer-dark size-8 shrink-0 rounded-lg" />
            <div className="space-y-1 min-w-0">
              <div className="skeleton-shimmer-dark h-2.5 w-24 rounded" />
              <div className="skeleton-shimmer-dark h-2 w-16 rounded" />
            </div>
          </div>
          <div className="skeleton-shimmer-dark h-5 w-12 shrink-0 rounded-full" />
        </div>
      </div>

      {/* محتوى البطاقة */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="skeleton-shimmer-dark h-3.5 w-20 rounded-md" />
          <div className="skeleton-shimmer-dark h-3.5 w-28 rounded-md" />
        </div>

        <div className="skeleton-shimmer-dark mb-2 h-5 w-3/4 rounded-lg sm:h-6" />
        <div className="space-y-1.5 mb-5">
          <div className="skeleton-shimmer-dark h-3.5 w-full rounded-md" />
          <div className="skeleton-shimmer-dark h-3.5 w-4/5 rounded-md" />
        </div>

        {/* زر الإجراء */}
        <div className="mt-auto">
          <div className="skeleton-shimmer-dark min-h-[44px] w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function PortfolioSectionSkeleton({ sectionId = 'showcase' }: { sectionId?: string }) {
  return (
    <section
      id={sectionId}
      dir="rtl"
      aria-hidden="true"
      className="relative w-full overflow-x-hidden border-t border-white/[0.08] bg-[#07070B] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20 scroll-mt-[68px] sm:scroll-mt-[84px]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-8 flex max-w-3xl flex-col items-center space-y-3 text-center sm:mb-12 sm:space-y-4">
          <div className="skeleton-shimmer-dark h-3.5 w-28 rounded-md" />
          <div className="skeleton-shimmer-dark h-8 w-64 rounded-xl sm:h-10 sm:w-80" />
          <div className="skeleton-shimmer-dark h-4 w-11/12 max-w-xl rounded-md" />
          <div className="skeleton-shimmer-dark h-4 w-3/4 max-w-md rounded-md" />
        </div>

        <div className="mb-8 flex items-center justify-center gap-2 overflow-hidden sm:mb-10">
          {[80, 112, 108, 128, 96, 104].map((w, idx) => (
            <div
              key={idx}
              style={{ width: w }}
              className="skeleton-shimmer-dark h-[42px] shrink-0 rounded-full"
            />
          ))}
        </div>

        <div className="portfolio-cards-grid flex flex-wrap justify-center gap-5 sm:gap-6">
          {[0, 1, 2, 3, 4].map((idx) => (
            <PortfolioCardSkeleton key={idx} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSectionSkeleton({ sectionId = 'contact' }: { sectionId?: string }) {
  return (
    <section
      id={sectionId}
      aria-hidden="true"
      className="relative isolate overflow-hidden bg-[#0A0A0A] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20 scroll-mt-[68px] sm:scroll-mt-[84px]"
    >
      <div className="mx-auto max-w-4xl space-y-10 sm:space-y-12">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="skeleton-shimmer-dark h-8 w-56 rounded-full" />
          <div className="skeleton-shimmer-dark h-9 w-80 max-w-full rounded-xl sm:h-12 sm:w-[460px]" />
          <div className="skeleton-shimmer-dark h-4 w-11/12 max-w-xl rounded-md" />
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-[#111116] p-4 sm:p-8 lg:p-10 space-y-6 shadow-2xl shadow-purple-950/30">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="skeleton-shimmer-dark h-4 w-48 rounded-md" />
            <div className="skeleton-shimmer-dark h-8 w-44 rounded-xl" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="space-y-2">
              <div className="skeleton-shimmer-dark h-3 w-24 rounded" />
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl" />
            </div>
            <div className="space-y-2">
              <div className="skeleton-shimmer-dark h-3 w-28 rounded" />
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="space-y-2">
              <div className="skeleton-shimmer-dark h-3 w-24 rounded" />
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl" />
            </div>
            <div className="space-y-2">
              <div className="skeleton-shimmer-dark h-3 w-32 rounded" />
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="skeleton-shimmer-dark h-3 w-36 rounded" />
            <div className="skeleton-shimmer-dark h-16 w-full rounded-2xl" />
          </div>

          <div className="space-y-2">
            <div className="skeleton-shimmer-dark h-3 w-44 rounded" />
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl" />
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl" />
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl sm:col-span-2" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="skeleton-shimmer-dark h-3 w-24 rounded" />
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl" />
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl" />
              <div className="skeleton-shimmer-dark h-12 w-full rounded-2xl" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="skeleton-shimmer-dark h-3 w-36 rounded" />
              <div className="skeleton-shimmer-dark h-7 w-24 rounded-xl" />
            </div>
            <div className="skeleton-shimmer-dark h-28 w-full rounded-2xl" />
          </div>

          <div className="skeleton-shimmer-dark h-14 w-full rounded-2xl" />
        </div>
      </div>
    </section>
  );
}

export function FooterSkeleton() {
  return (
    <footer
      aria-hidden="true"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#070708] px-4 py-4 sm:py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:gap-5 md:flex-row">
        <div className="flex flex-col items-center gap-2.5 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="skeleton-shimmer-dark size-7 sm:size-8 rounded-lg" />
            <div className="skeleton-shimmer-dark h-4 w-24 rounded-md" />
          </div>
          <div className="skeleton-shimmer-dark h-3 w-56 rounded-md" />
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="skeleton-shimmer-dark h-3 w-12 rounded" />
          <div className="skeleton-shimmer-dark h-3 w-20 rounded" />
          <div className="skeleton-shimmer-dark h-3 w-24 rounded" />
          <div className="skeleton-shimmer-dark h-3 w-16 rounded" />
        </div>

        <div className="flex items-center gap-3">
          <div className="skeleton-shimmer-dark h-3 w-24 rounded" />
          <div className="skeleton-shimmer-dark size-8 rounded-lg" />
        </div>
      </div>
    </footer>
  );
}

export function AdminModalSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
    >
      <div className="w-full max-w-6xl rounded-3xl border border-purple-500/30 bg-[#0B0B11] overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="skeleton-shimmer-dark size-10 rounded-xl" />
            <div className="space-y-1.5">
              <div className="skeleton-shimmer-dark h-4 w-48 rounded-md" />
              <div className="skeleton-shimmer-dark h-3 w-64 rounded-md" />
            </div>
          </div>
          <div className="skeleton-shimmer-dark size-9 rounded-xl" />
        </div>
        <div className="p-8 sm:p-14 flex flex-col items-center space-y-5">
          <div className="skeleton-shimmer-dark size-16 rounded-2xl" />
          <div className="skeleton-shimmer-dark h-6 w-52 rounded-lg" />
          <div className="skeleton-shimmer-dark h-12 w-full max-w-md rounded-xl" />
          <div className="skeleton-shimmer-dark h-12 w-full max-w-md rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function MustaqbalPageSkeleton() {
  return (
    <div dir="rtl" aria-hidden="true" className="min-h-screen bg-[#f8f9ff]">
      <div className="w-full bg-[#07070B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-11 flex items-center justify-between">
          <div className="skeleton-shimmer-dark h-4 w-32 rounded-md" />
          <div className="skeleton-shimmer-dark hidden sm:block h-4 w-72 rounded-md" />
          <div className="skeleton-shimmer-dark h-7 w-28 rounded-lg" />
        </div>
      </div>

      <header className="w-full bg-white/90 border-b border-[#0f2942]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="skeleton-shimmer size-10 md:size-11 rounded-full" />
            <div className="space-y-1.5">
              <div className="skeleton-shimmer h-4 w-32 rounded-md" />
              <div className="skeleton-shimmer h-3 w-24 rounded-md" />
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <div className="skeleton-shimmer h-9 w-36 rounded-full" />
            <div className="skeleton-shimmer h-9 w-40 rounded-full" />
            <div className="skeleton-shimmer h-9 w-36 rounded-full" />
          </div>
          <div className="skeleton-shimmer h-10 w-28 rounded-full" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14 space-y-10">
        <div className="flex flex-col items-center space-y-4 max-w-3xl mx-auto text-center">
          <div className="skeleton-shimmer h-8 w-56 rounded-full" />
          <div className="skeleton-shimmer h-12 w-4/5 rounded-2xl" />
          <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
          <div className="flex gap-3 pt-2">
            <div className="skeleton-shimmer h-12 w-40 rounded-full" />
            <div className="skeleton-shimmer h-12 w-36 rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-[#e5eeff] space-y-2">
              <div className="skeleton-shimmer h-8 w-16 mx-auto rounded-lg" />
              <div className="skeleton-shimmer h-3.5 w-24 mx-auto rounded" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-white rounded-3xl p-4 border border-[#e5eeff] space-y-4">
              <div className="skeleton-shimmer w-full aspect-square rounded-2xl" />
              <div className="skeleton-shimmer h-6 w-3/4 rounded-lg" />
              <div className="skeleton-shimmer h-4 w-full rounded-md" />
              <div className="flex justify-between pt-3 border-t border-[#eff4ff]">
                <div className="skeleton-shimmer h-3.5 w-24 rounded" />
                <div className="skeleton-shimmer h-3.5 w-16 rounded" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
