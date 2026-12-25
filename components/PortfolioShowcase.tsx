'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image, { type ImageProps } from 'next/image';
import { PortfolioCardSkeleton } from '@/components/SectionSkeletons';

export { PortfolioCardSkeleton };

export type PortfolioCategory =
  | 'الكل'
  | 'مطاعم وضيافة'
  | 'مدارس وتعليم'
  | 'مراكز طبية ومشافي'
  | 'نقل وخدمات'
  | 'فنادق وسياحة';

export interface PortfolioModel {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'الكل'>;
  sectorLabel: string;
  domainLabel: string;
  description: string;
  demoUrl: string;
  defaultDevice: 'desktop' | 'mobile';
}

const FILTER_CATEGORIES: PortfolioCategory[] = [
  'الكل',
  'مطاعم وضيافة',
  'مدارس وتعليم',
  'مراكز طبية ومشافي',
  'نقل وخدمات',
  'فنادق وسياحة',
];

const HERO_IMAGES = {
  layaliPlatter:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCIzz2p9iI2CCBO7RCyyZVsHCZ7Aqu9wPD56J7QdhK34YDMquEuzY71CCKtOkBSSyWt0ga-oZKIesAP5CePgvdNN2x6mpXeT0S20L5VG7VTJkuulpIyxtjM8vDVctMb5Tukx8QfSZ-y2Cndyx2QO1PtgdjiMKa0FzJ6DKfqa6CP-qsfEfF_9vdPlql5_WJyQ-BxzfX5pbqY0gen2rOC9R6CkWapSYq735DCDDzDQA',
  jeelLab:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBfphHvB4KbM2bPHsN8LGw6tXbnYh70pScD2zHD5eORjk1baSr51eqz5eKDe6fusZGyI20ZncRNOa4LBeRj0SK25Qsm8iVMUwGbLc5qRvsSCSaIo4uDVqb2gsAvs12GsYPRijoy1k5KfqDrWV44182yuMFsCG_3Z98qSen7w1IOHSSpLgTMOITxf3eWKy3eqnd81uQeWOUsRQrMInWUyfqyAoPUkT9-NV0fZB9jGQ',
  shamTheatre:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDa-GImp3KmQz2JCMsqfzb7MF0SxDMnLfCtMHVK_I7Pohz0Jnrjxodd1bwghUamSItHx3Lw9zsr5g3PpolAMQQMmjFolsHgcgGCVwP-1xzaCj_MgLDxhenH2ZITBYOlU83lrjaYAJ5IIiGm4msOtXj5a2MlLUaELoVSozH_gE6gZFeKxuhMubK1O8iaQd88hs79qG59y-3BbrmN6XmVqcc09JfjrfcEVZdA8RYDew',
  alQafilahBus:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBbishHEgZt3o0oawwwfyFaguFXRUueAPpNLI0XGTptBf8AkyJbfkWRB6dA-aZdgoIydSvcGdvCVhEs-reAynVBbSnpJzkJFTsjaPIu4LFbsm1njcBfPxiR1FlVi_bsNf7yx8tyYdXmeFJd8xHqUnWcl5JEK_SwzTJnvEm--OBudQNaoZ5FL8-ONEQx4sg9QXoNvYaNWPeuXOTr3EcvVRvfPL8tuL58bRxwNv9FWQ',
  jasmineCourtyard:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD_p2ms9UAmsI00jw0wo7kZlK_PQZhGUi0clLBPjrw5R78HrjT7qp_LzCo-R_9WNxUORZsBnf3hBVUWOMKeCA0qkkzYlvOMGoKchvnxx_nIxw0iTf2kUXil4Ov8SRDZVQPJJ3HSO86Fyu_RQqAx5UYq5XF6sUzmR0s5T3i1vTGsb2aU6vgOPMyN0ed9vaRpIAsZr2DckGbB5sgurpU8d9Wwi0KP4gSTkl8BXMXISA',
};

const PORTFOLIO_MODELS: PortfolioModel[] = [
  {
    id: 'layali-alsham',
    title: 'مطعم ليالي الشام',
    category: 'مطاعم وضيافة',
    sectorLabel: 'مطاعم وضيافة',
    domainLabel: 'layali-alsham.sy',
    description:
      'قائمة طعام كاملة بالأصناف والأسعار، سلة طلبات فورية عبر واتساب، وحجز طاولات في واجهة دمشقية داكنة بلمسات ذهبية.',
    demoUrl: '/demos/layali-alsham.html',
    defaultDevice: 'mobile',
  },
  {
    id: 'jeel-alamal',
    title: 'مدرسة جيل الأمل الحديثة',
    category: 'مدارس وتعليم',
    sectorLabel: 'مدارس وتعليم',
    domainLabel: 'jeel-alamal.edu.sy',
    description:
      'موقع مدرسي متكامل يضم المراحل الدراسية، المزايا التنافسية، لوحة شرف المتفوقين، المرافق الذكية، ونموذج تسجيل إلكتروني.',
    demoUrl: '/demos/jeel-alamal.html',
    defaultDevice: 'desktop',
  },
  {
    id: 'sham-orthopedic',
    title: 'مشفى الشام التخصصي للجراحة العظمية والمفاصل',
    category: 'مراكز طبية ومشافي',
    sectorLabel: 'مراكز طبية ومشافي',
    domainLabel: 'sham-ortho.med.sy',
    description:
      'بوابة حجز مواعيد طبية متكاملة، دليل الأطباء والتخصصات العظمية، شريط طوارئ 24/7، وشبكة التأمين الطبي.',
    demoUrl: '/demos/sham-orthopedic.html',
    defaultDevice: 'mobile',
  },
  {
    id: 'al-qafilah',
    title: 'شركة القافلة للنقل الداخلي',
    category: 'نقل وخدمات',
    sectorLabel: 'نقل وخدمات',
    domainLabel: 'al-qafilah.sy',
    description:
      'محرك حجز تذاكر البولمان الفوري، جدول الرحلات اليومية والأسعار بين المحافظات، خدمة شحن الطرود، ودليل المحطات.',
    demoUrl: '/demos/al-qafilah.html',
    defaultDevice: 'mobile',
  },
  {
    id: 'jasmine-palace',
    title: 'فندق قصر الياسمين — دمشق',
    category: 'فنادق وسياحة',
    sectorLabel: 'فنادق وسياحة',
    domainLabel: 'jasmine-palace.sy',
    description:
      'محرك حجز فندقي مباشر بدون عمولات، استعراض الأجنحة والغرف الفاخرة، قاعة المؤتمرات، ومرافق الضيافة الدمشقية.',
    demoUrl: '/demos/jasmine-palace.html',
    defaultDevice: 'mobile',
  },
];

interface ShowcaseImageProps extends ImageProps {
  skeletonVariant?: 'dark' | 'light';
  skeletonClassName?: string;
  loadedOpacityClass?: string;
}

function ShowcaseImage({
  skeletonVariant = 'dark',
  skeletonClassName = '',
  loadedOpacityClass = 'opacity-100',
  className = '',
  alt,
  onLoad,
  onError,
  ...props
}: ShowcaseImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      const id = window.requestAnimationFrame(() => setIsLoaded(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  return (
    <>
      {!isLoaded && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            skeletonVariant === 'light' ? 'skeleton-shimmer' : 'skeleton-shimmer-dark'
          } ${skeletonClassName}`}
        />
      )}
      <Image
        ref={imgRef}
        alt={alt}
        decoding="async"
        {...props}
        onLoad={(e) => {
          setIsLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setIsLoaded(true);
          onError?.(e);
        }}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? loadedOpacityClass : 'opacity-0'
        }`}
      />
    </>
  );
}

function HeroMiniPreview({ model }: { model: PortfolioModel }) {
  return (
    <div aria-hidden="true" className="flex h-full w-full flex-col overflow-hidden bg-[#0b0d13] select-none">
      {/* شريط المتصفح العلوي المصغر */}
      <div className="flex h-7 shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#141722] px-2.5 sm:px-3">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <span dir="ltr" className="min-w-0 truncate rounded bg-black/40 px-2 py-0.5 text-[9px] font-medium text-zinc-300">
          {model.domainLabel}
        </span>
        <span className="shrink-0 text-[9px] font-bold text-cyan-300">
          {model.defaultDevice === 'mobile' ? 'تطبيق ويب' : 'موقع متكامل'}
        </span>
      </div>

      {/* محتوى المعاينة المصغرة لكل مشروع */}
      <div className="relative flex-1 overflow-hidden">
        {model.id === 'layali-alsham' && (
          <div className="relative flex h-full w-full flex-col justify-between bg-[#131315] p-3 text-white">
            <ShowcaseImage
              src={HERO_IMAGES.layaliPlatter}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              loading="lazy"
              referrerPolicy="no-referrer"
              skeletonVariant="dark"
              skeletonClassName="z-[1]"
              className="pointer-events-none object-cover"
              loadedOpacityClass="opacity-35"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#131315]/95 via-[#131315]/75 to-[#131315]/95" />

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#f2ca50]/60 bg-[#1f1f22] text-[#f2ca50]">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 3l2.4 5 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" />
                  </svg>
                </span>
                <span className="text-[11px] font-black text-[#f2ca50]">ليالي الشام | Menu</span>
              </div>
              <span className="rounded-full bg-[#92130e]/85 px-2 py-0.5 text-[9px] font-bold text-[#ffdad6]">
                مفتوح حتى 2:00 ص
              </span>
            </div>

            {/* Hero Headline + Actions */}
            <div className="relative z-10 my-auto flex flex-col items-center text-center">
              <span className="mb-1 rounded-full border border-[#f2ca50]/30 bg-[#1b1b1d]/90 px-2 py-0.5 text-[9px] font-bold text-[#f2ca50]">
                طعم المشاوي الشامية على أصولها
              </span>
              <p className="max-w-[270px] text-[13px] font-black leading-snug text-white">
                ليالي الشام.. أصالة النكهة وتجربة الضيافة الدمشقية
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="rounded-full bg-[#d4af37] px-2.5 py-1 text-[9px] font-black text-[#241a00]">
                  تصفح المنيو واطلب الآن
                </span>
                <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-[9px] font-bold text-white">
                  احجز طاولتك
                </span>
              </div>
            </div>

            {/* Mini Dish Card Strip */}
            <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#201f21]/95 px-2.5 py-1.5 backdrop-blur-sm">
              <div className="flex items-center gap-2 min-w-0">
                <div className="relative h-8 w-11 shrink-0 overflow-hidden rounded-lg bg-white/5">
                  <ShowcaseImage
                    src={HERO_IMAGES.layaliPlatter}
                    alt="كومبو ليالي الشام الملكي"
                    width={44}
                    height={32}
                    sizes="44px"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    skeletonVariant="dark"
                    className="h-8 w-11 rounded-lg object-cover"
                  />
                </div>
                <div className="min-w-0 text-right">
                  <p className="truncate text-[10px] font-extrabold text-white">كومبو ليالي الشام الملكي</p>
                  <p className="text-[9px] font-bold text-[#f2ca50]">185,000 ل.س · تقييم 4.9 ★</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[#d4af37] px-2 py-0.5 text-[9px] font-black text-[#241a00]">
                + أضف
              </span>
            </div>
          </div>
        )}

        {model.id === 'jeel-alamal' && (
          <div className="relative flex h-full w-full flex-col justify-between bg-[#001428] p-3 text-white">
            <ShowcaseImage
              src={HERO_IMAGES.jeelLab}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              loading="lazy"
              referrerPolicy="no-referrer"
              skeletonVariant="dark"
              skeletonClassName="z-[1]"
              className="pointer-events-none object-cover"
              loadedOpacityClass="opacity-30"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#001428] via-[#001428]/85 to-[#001428]/55" />

            {/* Top Nav */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#006a61] text-[#89f5e7]">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </span>
                <span className="text-[11px] font-extrabold text-white">مدرسة جيل الأمل الحديثة</span>
              </div>
              <span className="rounded-md bg-[#006a61] px-2 py-0.5 text-[9px] font-bold text-white">
                سجّل الآن
              </span>
            </div>

            {/* Hero Content */}
            <div className="relative z-10 my-auto flex flex-col items-start text-right">
              <span className="mb-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[9px] font-bold text-[#89f5e7] backdrop-blur-sm">
                التسجيل مفتوح 2025 - 2026
              </span>
              <p className="text-[13px] font-black leading-snug text-white">
                نصنع قادة المستقبل.. <span className="text-[#89f5e7]">تعليم حديث</span> يجمع بين الأصالة والابتكار
              </p>
              <p className="mt-1 text-[10px] font-medium text-slate-200">
                منهاج ثنائي اللغة • مختبرات STEM • لوحة شرف • نموذج تسجيل
              </p>
            </div>

            {/* Floating Stats Bar Preview */}
            <div className="relative z-10 grid grid-cols-4 gap-1 rounded-xl bg-white p-1.5 text-center text-[#001428] shadow-lg">
              <div className="rounded-lg bg-[#f0f3ff] py-1">
                <span className="block text-[10px] font-black text-[#006a61]">+15</span>
                <span className="block text-[8px] font-bold">عاماً خبرة</span>
              </div>
              <div className="rounded-lg bg-[#f0f3ff] py-1">
                <span className="block text-[10px] font-black text-[#006a61]">99%</span>
                <span className="block text-[8px] font-bold">نسبة تفوق</span>
              </div>
              <div className="rounded-lg bg-[#f0f3ff] py-1">
                <span className="block text-[10px] font-black text-[#006a61]">+45</span>
                <span className="block text-[8px] font-bold">مختبراً</span>
              </div>
              <div className="rounded-lg bg-[#f0f3ff] py-1">
                <span className="block text-[10px] font-black text-[#006a61]">GPS</span>
                <span className="block text-[8px] font-bold">نقل آمن</span>
              </div>
            </div>
          </div>
        )}

        {model.id === 'sham-orthopedic' && (
          <div className="relative flex h-full w-full flex-col justify-between bg-[#f7f9fb] p-3 text-[#191c1e]">
            {/* Emergency Strip + Header */}
            <div className="relative z-10 space-y-1">
              <div className="flex items-center justify-between rounded-md bg-[#ba1a1a] px-2 py-0.5 text-[9px] font-bold text-white">
                <span>إسعاف وطوارئ العظام 24/7</span>
                <span dir="ltr">011-9876</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#006398] text-white">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                  <span className="text-[11px] font-extrabold text-[#006398]">مشفى الشام التخصصي</span>
                </div>
                <span className="rounded bg-[#006398]/10 px-2 py-0.5 text-[9px] font-bold text-[#006398]">
                  حجز فوري
                </span>
              </div>
            </div>

            {/* Hero Text + Operating Theatre Photo Card */}
            <div className="relative z-10 my-auto grid grid-cols-12 items-center gap-2">
              <div className="col-span-7 text-right">
                <p className="text-[12px] font-black leading-snug text-[#191c1e]">
                  نعيد إليك حرية الحركة.. جراحة العظام والمفاصل
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  <span className="rounded-md bg-[#002113] px-2 py-0.5 text-[9px] font-bold text-[#00d494]">
                    احجز بالعيادة
                  </span>
                  <span className="rounded-md bg-[#cce5ff] px-2 py-0.5 text-[9px] font-bold text-[#001d31]">
                    واتساب
                  </span>
                </div>
              </div>
              <div className="col-span-5 relative h-20 overflow-hidden rounded-xl shadow">
                <ShowcaseImage
                  src={HERO_IMAGES.shamTheatre}
                  alt="غرفة عمليات مشفى الشام"
                  fill
                  sizes="(min-width: 1024px) 140px, 30vw"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  skeletonVariant="light"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-1.5">
                  <span className="text-[8px] font-bold text-white">عزل هوائي فائق التعقيم</span>
                </div>
              </div>
            </div>

            {/* Clinical Metrics Bar */}
            <div className="relative z-10 grid grid-cols-3 gap-1.5 border-t border-slate-200 pt-1.5 text-center">
              <div className="rounded-lg border border-slate-200 bg-white py-1 text-[9px] font-extrabold text-[#006398]">
                +25 استشارياً
              </div>
              <div className="rounded-lg border border-slate-200 bg-white py-1 text-[9px] font-extrabold text-[#007550]">
                99.2% نجاح
              </div>
              <div className="rounded-lg border border-slate-200 bg-white py-1 text-[9px] font-extrabold text-slate-700">
                +12,000 عملية
              </div>
            </div>
          </div>
        )}

        {model.id === 'al-qafilah' && (
          <div className="relative flex h-full w-full flex-col justify-between bg-[#131b2e] p-3 text-white">
            <ShowcaseImage
              src={HERO_IMAGES.alQafilahBus}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              loading="lazy"
              referrerPolicy="no-referrer"
              skeletonVariant="dark"
              skeletonClassName="z-[1]"
              className="pointer-events-none object-cover"
              loadedOpacityClass="opacity-40"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#131b2e]/95 via-[#131b2e]/70 to-[#131b2e]/95" />

            {/* Top Notice + Brand */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#006c4a] text-[#85f8c4]">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="5" width="18" height="11" rx="2" />
                    <circle cx="7.5" cy="18.5" r="1.5" />
                    <circle cx="16.5" cy="18.5" r="1.5" />
                  </svg>
                </span>
                <span className="text-[11px] font-extrabold text-white">شركة القافلة للنقل الداخلي</span>
              </div>
              <span className="rounded-full bg-[#006c4a] px-2 py-0.5 text-[9px] font-bold text-[#85f8c4]">
                مفتوح الآن
              </span>
            </div>

            {/* Hero Headline */}
            <div className="relative z-10 my-auto text-right">
              <span className="mb-1 inline-block rounded-full bg-[#006c4a]/90 px-2 py-0.5 text-[9px] font-bold text-white">
                الناقل الوطني الموثوق الأول
              </span>
              <p className="text-[13px] font-black leading-snug text-white">
                سفر آمن، مواعيد دقيقة، وراحة تليق بكم وبعائلاتكم
              </p>
            </div>

            {/* Floating Booking Widget Preview */}
            <div className="relative z-10 rounded-xl bg-white p-2 text-[#0b1c30] shadow-lg">
              <div className="mb-1.5 flex items-center justify-between text-[9px] font-extrabold">
                <span>دمشق العباسيين ⟵ حلب الراموسة</span>
                <span className="rounded bg-[#eff4ff] px-1.5 py-0.5 text-[#006c4a]">VIP 2+1</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] font-semibold text-slate-600">مقاعد عائلية · شحن طرود</span>
                <span className="rounded-md bg-[#006c4a] px-2.5 py-1 text-[9px] font-extrabold text-white">
                  احجز مقعدك
                </span>
              </div>
            </div>
          </div>
        )}

        {model.id === 'jasmine-palace' && (
          <div className="relative flex h-full w-full flex-col justify-between bg-[#fcf9f2] p-3 text-[#1c1c18]">
            {/* Royal Header */}
            <div className="relative z-10 flex items-center justify-between rounded-lg bg-[#131b2e] px-2.5 py-1.5 text-white">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#835400] text-[#ffbd63]">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M3 21h18M5 21V9l7-4 7 4v12M9 21v-5h6v5" />
                  </svg>
                </span>
                <span className="text-[11px] font-extrabold text-[#ffbd63]">فندق قصر الياسمين — دمشق</span>
              </div>
              <span className="rounded bg-[#ffbd63] px-2 py-0.5 text-[9px] font-black text-[#2a1800]">
                حجز مباشر
              </span>
            </div>

            {/* Real Courtyard Hero Photo with Overlay */}
            <div className="relative z-10 my-1.5 h-32 overflow-hidden rounded-xl shadow">
              <ShowcaseImage
                src={HERO_IMAGES.jasmineCourtyard}
                alt="بهو فندق قصر الياسمين بدمشق"
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                loading="lazy"
                referrerPolicy="no-referrer"
                skeletonVariant="light"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e]/90 via-[#131b2e]/35 to-transparent flex flex-col justify-end p-2.5 text-white">
                <span className="mb-0.5 self-start rounded bg-[#ffbd63]/95 px-1.5 py-0.5 text-[8px] font-black text-[#2a1800]">
                  ضيافة دمشقية خمس نجوم
                </span>
                <p className="text-[12px] font-black leading-snug">
                  أصالة الضيافة الدمشقية وإقامة راقية في قلب دمشق
                </p>
              </div>
            </div>

            {/* Trust Badges Strip */}
            <div className="relative z-10 grid grid-cols-3 gap-1.5 text-center">
              <div className="rounded-lg border border-[#e5e2db] bg-white py-1 text-[9px] font-bold text-[#835400]">
                كهرباء 24/7
              </div>
              <div className="rounded-lg border border-[#e5e2db] bg-white py-1 text-[9px] font-bold text-[#131b2e]">
                فايبر فائق
              </div>
              <div className="rounded-lg border border-[#e5e2db] bg-white py-1 text-[9px] font-bold text-[#069669]">
                بدون عمولات
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SkeletonShimmerScreen({ isDark = false }: { isDark?: boolean }) {
  const shimmerClass = isDark ? 'skeleton-shimmer-dark' : 'skeleton-shimmer';

  return (
    <div
      dir="rtl"
      aria-label="جاري تحميل المعاينة الحية"
      className={`h-full w-full overflow-hidden p-4 sm:p-6 lg:rounded-xl lg:border ${
        isDark
          ? 'bg-[#131315] lg:border-white/10'
          : 'bg-white lg:border-slate-200'
      }`}
    >
      {/* Skeleton Top Bar */}
      <div
        className={`mb-5 flex items-center justify-between gap-4 border-b pb-4 ${
          isDark ? 'border-white/10' : 'border-slate-100'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className={`${shimmerClass} h-9 w-9 rounded-xl`} />
          <div className={`${shimmerClass} h-4 w-32 rounded-md sm:w-44`} />
        </div>
        <div className="flex items-center gap-2">
          <div className={`${shimmerClass} hidden h-4 w-16 rounded-md sm:block`} />
          <div className={`${shimmerClass} hidden h-4 w-16 rounded-md sm:block`} />
          <div className={`${shimmerClass} h-8 w-24 rounded-full`} />
        </div>
      </div>

      {/* Skeleton Hero Banner */}
      <div
        className={`mb-6 rounded-2xl border p-4 sm:p-6 ${
          isDark
            ? 'border-white/10 bg-white/[0.03]'
            : 'border-slate-100 bg-slate-50/70'
        }`}
      >
        <div className={`${shimmerClass} mb-3 h-5 w-28 rounded-full`} />
        <div className={`${shimmerClass} mb-2.5 h-7 w-4/5 rounded-lg sm:h-8 sm:w-2/3`} />
        <div className={`${shimmerClass} mb-5 h-4 w-3/5 rounded-md`} />
        <div className="flex flex-wrap gap-3">
          <div className={`${shimmerClass} h-10 w-36 rounded-xl`} />
          <div className={`${shimmerClass} h-10 w-28 rounded-xl`} />
        </div>
      </div>

      {/* Skeleton Content Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className={`rounded-2xl border p-3.5 ${
              isDark
                ? 'border-white/10 bg-white/[0.02]'
                : 'border-slate-100 bg-slate-50/50'
            }`}
          >
            <div className={`${shimmerClass} mb-3 h-28 w-full rounded-xl`} />
            <div className={`${shimmerClass} mb-2 h-4 w-3/4 rounded-md`} />
            <div className={`${shimmerClass} mb-3 h-3 w-full rounded-md`} />
            <div className={`${shimmerClass} h-8 w-28 rounded-lg`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export interface PortfolioShowcaseProps {
  isLoading?: boolean;
  sectionId?: string;
}

export default function PortfolioShowcase({
  isLoading: propIsLoading,
  sectionId = 'showcase',
}: PortfolioShowcaseProps = {}) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('الكل');
  const [activeDemo, setActiveDemo] = useState<PortfolioModel | null>(null);
  const [demoHtml, setDemoHtml] = useState<string | null>(null);
  const [demoError, setDemoError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [isIframeLoading, setIsIframeLoading] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('mobile');
  const [internalLoading, setInternalLoading] = useState(false);
  const isLoading = propIsLoading !== undefined ? propIsLoading : internalLoading;
  const categoryBarRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const demoHtmlCacheRef = useRef<Record<string, string>>({});
  const postLoadFallbackRef = useRef<number | null>(null);
  const categoryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (categoryTimerRef.current) {
        window.clearTimeout(categoryTimerRef.current);
      }
    };
  }, []);

  const handleCategorySelect = (category: PortfolioCategory) => {
    if (category === selectedCategory) return;
    if (categoryTimerRef.current) {
      window.clearTimeout(categoryTimerRef.current);
      categoryTimerRef.current = null;
    }
    if (propIsLoading === undefined) {
      setInternalLoading(true);
      setSelectedCategory(category);
      categoryTimerRef.current = window.setTimeout(() => {
        setInternalLoading(false);
        categoryTimerRef.current = null;
      }, 280);
    } else {
      setSelectedCategory(category);
    }
  };

  const filteredModels =
    selectedCategory === 'الكل'
      ? PORTFOLIO_MODELS
      : PORTFOLIO_MODELS.filter((item) => item.category === selectedCategory);

  const scrollCategories = (direction: 'prev' | 'next') => {
    const container = categoryBarRef.current;
    if (!container) return;
    const delta = direction === 'next' ? -180 : 180;
    container.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const openLiveDemo = (model: PortfolioModel) => {
    if (postLoadFallbackRef.current) {
      window.clearTimeout(postLoadFallbackRef.current);
      postLoadFallbackRef.current = null;
    }
    const cachedHtml = demoHtmlCacheRef.current[model.id] ?? null;
    setDemoError(false);
    setDemoHtml(cachedHtml);
    setIsIframeLoading(true);
    setPreviewDevice(model.defaultDevice);
    setActiveDemo(model);
  };

  const revealIframe = useCallback(() => {
    if (postLoadFallbackRef.current) {
      window.clearTimeout(postLoadFallbackRef.current);
      postLoadFallbackRef.current = null;
    }
    try {
      const rootEl = iframeRef.current?.contentDocument?.documentElement;
      if (rootEl && !rootEl.classList.contains('fonts-ready')) {
        rootEl.classList.add('fonts-ready');
      }
    } catch {
      // ignore cross-origin access errors
    }
    setIsIframeLoading(false);
  }, []);

  const closeLiveDemo = useCallback(() => {
    if (postLoadFallbackRef.current) {
      window.clearTimeout(postLoadFallbackRef.current);
      postLoadFallbackRef.current = null;
    }
    // تفريغ الـ iframe فوراً من الـ DOM لتوفير الذاكرة والإنترنت
    setActiveDemo(null);
    setDemoHtml(null);
    setDemoError(false);
    setIsIframeLoading(false);
  }, []);

  const handleIframeLoad = useCallback(() => {
    try {
      const rootEl = iframeRef.current?.contentDocument?.documentElement;
      const isReady =
        rootEl?.classList.contains('fonts-ready') ||
        rootEl?.dataset?.tailwindReady === '1';
      if (isReady) {
        revealIframe();
        return;
      }
    } catch {
      // ignore cross-origin access errors
    }

    // ننتظر إشارة DEMO_READY بعد اكتمال تصيير التنسيقات والخطوط داخل الإطار؛ مهلة قصيرة للموثوقية
    if (postLoadFallbackRef.current) {
      window.clearTimeout(postLoadFallbackRef.current);
    }
    postLoadFallbackRef.current = window.setTimeout(() => {
      revealIframe();
    }, 1500);
  }, [revealIframe]);

  // جلب محتوى المعاينة محلياً وتمريره عبر srcDoc لتجاوز حظر frame-ancestors على الاستضافة
  useEffect(() => {
    if (!activeDemo) return;

    const cached = demoHtmlCacheRef.current[activeDemo.id];
    if (cached) {
      setDemoError(false);
      setDemoHtml(cached);
      return;
    }

    const controller = new AbortController();
    let cancelled = false;

    fetch(activeDemo.demoUrl, {
      signal: controller.signal,
      credentials: 'same-origin',
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch demo: ${res.status}`);
        }
        return res.text();
      })
      .then((html) => {
        if (cancelled) return;
        if (!html || !html.includes('<html')) {
          throw new Error('Invalid demo HTML response');
        }
        demoHtmlCacheRef.current[activeDemo.id] = html;
        setDemoError(false);
        setDemoHtml(html);
      })
      .catch((err) => {
        if (cancelled || (err && err.name === 'AbortError')) return;
        setDemoError(true);
        setIsIframeLoading(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [activeDemo, retryCount]);

  useEffect(() => {
    if (!activeDemo) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLiveDemo();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDemo, closeLiveDemo]);

  useEffect(() => {
    if (!activeDemo || !demoHtml) return;

    // مهلة أمان قصوى لكشف الإطار حتى لو تعذر تحميل الخطوط الخارجية
    const fallbackTimer = window.setTimeout(() => {
      revealIframe();
    }, 3000);

    const pollTimer = window.setInterval(() => {
      try {
        const rootEl = iframeRef.current?.contentDocument?.documentElement;
        if (
          rootEl &&
          (rootEl.classList.contains('fonts-ready') ||
            rootEl.dataset?.tailwindReady === '1')
        ) {
          window.clearInterval(pollTimer);
          window.clearTimeout(fallbackTimer);
          revealIframe();
        }
      } catch {
        // ignore cross-origin access errors
      }
    }, 100);

    const onMessage = (e: MessageEvent) => {
      const sameFrame =
        e.source != null && e.source === iframeRef.current?.contentWindow;
      const sameOrigin = e.origin === window.location.origin;
      if (!sameFrame && !sameOrigin) return;
      if (e.data && e.data.type === 'DEMO_READY') {
        window.clearInterval(pollTimer);
        window.clearTimeout(fallbackTimer);
        revealIframe();
      }
    };

    window.addEventListener('message', onMessage);
    return () => {
      window.clearInterval(pollTimer);
      window.clearTimeout(fallbackTimer);
      if (postLoadFallbackRef.current) {
        window.clearTimeout(postLoadFallbackRef.current);
        postLoadFallbackRef.current = null;
      }
      window.removeEventListener('message', onMessage);
    };
  }, [activeDemo, demoHtml, revealIframe]);

  return (
    <section
      id={sectionId || undefined}
      dir="rtl"
      style={{
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif',
      }}
      className="relative w-full overflow-x-hidden border-t border-white/[0.08] bg-[#07070B] px-4 pt-7 pb-14 text-white sm:px-6 sm:pt-10 sm:pb-20 lg:px-8 lg:pt-12 lg:pb-24 scroll-mt-[68px] sm:scroll-mt-[84px]"
    >
      <div className="mx-auto max-w-6xl">
        {/* 1. ترويسة القسم */}
        <header className="mx-auto mb-5 max-w-3xl space-y-2.5 text-center sm:mb-7 sm:space-y-3">
          <p className="text-xs font-bold tracking-wide text-cyan-300 sm:text-sm">
            استعراض النماذج
          </p>
          <h2 className="text-balance text-2xl font-extrabold leading-[1.3] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            استعراض النماذج والمشاريع
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            مشاريع متكاملة مصممة بأعلى جودة لتعمل بسرعة فائقة على الجوال والشبكات البطيئة،
            اضغط على معاينة حية لتصفح كل موقع بكامل أقسامه وتفاصيله التفاعلية.
          </p>
        </header>

        {/* 2. شريط التصنيف الأفقي مع أسهم تنقل واضحة للجوال */}
        <div className="mb-5 sm:mb-7">
          <div className="flex items-center gap-2 sm:justify-center">
            <button
              type="button"
              onClick={() => scrollCategories('prev')}
              aria-label="التمرير لليمين في التصنيفات"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#11121A] text-zinc-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 sm:hidden"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>

            <div
              ref={categoryBarRef}
              role="tablist"
              aria-label="تصفية النماذج حسب القطاع"
              className="no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1 sm:flex-none sm:flex-wrap sm:justify-center"
            >
              {FILTER_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategorySelect(category)}
                    className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition-colors duration-150 sm:text-sm ${
                      isActive
                        ? 'border-cyan-400 bg-cyan-500 text-slate-950'
                        : 'border-white/12 bg-[#11121A] text-zinc-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollCategories('next')}
              aria-label="التمرير لليسار في التصنيفات"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#11121A] text-zinc-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 sm:hidden"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* 3. شبكة بطاقات المشاريع المتجاوبة والمتوازنة مع دعم Skeleton Shimmer */}
        <div
          className="portfolio-cards-grid flex flex-wrap justify-center gap-5 sm:gap-6"
          aria-busy={isLoading}
          data-loading={isLoading}
        >
          {isLoading ? (
            Array.from({ length: 6 }).map((_, idx) => (
              <PortfolioCardSkeleton key={idx} index={idx} />
            ))
          ) : (
            filteredModels.map((model) => (
              <article
                key={model.id}
                className="flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0E1017] transition-colors duration-150 hover:border-cyan-400/40 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                {/* واجهة معاينة مصغرة غنية تحاكي صفحة الهيرو والهوية البصرية الفعلية للمشروع */}
                <div className="relative min-h-[265px] w-full overflow-hidden border-b border-white/[0.08] sm:h-[290px]">
                  <HeroMiniPreview model={model} />
                </div>

                {/* محتوى البطاقة */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-cyan-300">
                      {model.sectorLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-300">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                      </svg>
                      <span>تصميم كامل التفاعلية</span>
                    </span>
                  </div>

                  <h3 className="mb-2 text-base font-extrabold leading-snug text-white sm:text-lg">
                    {model.title}
                  </h3>

                  <p className="mb-5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {model.description}
                  </p>

                  {/* زر أساسي واحد فقط: معاينة حية */}
                  <div className="mt-auto">
                    <button
                      type="button"
                      onClick={() => openLiveDemo(model)}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition-colors duration-150 hover:bg-cyan-400 active:scale-[0.99]"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        aria-hidden="true"
                      >
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      <span>معاينة حية</span>
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {/* 4. نافذة المعاينة الحية الكاملة مع شاشة التحميل الهيكلية المتموجة (Skeleton Shimmer Wave) */}
      {activeDemo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`معاينة ${activeDemo.title}`}
          className="fixed inset-0 z-[120] flex flex-col bg-[#06070B]"
        >
          {/* شريط التحكم العلوي */}
          <div className="flex min-h-[60px] items-center justify-between gap-3 border-b border-white/10 bg-[#0D0F17] px-3 py-2 sm:px-5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-extrabold text-white sm:text-base">
                {activeDemo.title}
              </p>
              <p className="truncate text-[11px] font-medium text-cyan-300">
                {activeDemo.sectorLabel} · جميع الأقسام التفاعلية متاحة للتمرير والتجربة
              </p>
            </div>

            {/* أزرار تبديل الشاشة (كمبيوتر / جوال) على الشاشات الكبيرة فقط */}
            <div
              className="hidden items-center gap-1 rounded-xl border border-white/10 bg-black/40 p-1 lg:inline-flex"
              aria-label="تبديل حجم الشاشة"
            >
              <button
                type="button"
                onClick={() => setPreviewDevice('mobile')}
                className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors ${
                  previewDevice === 'mobile'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="6" y="2" width="12" height="20" rx="2" />
                  <path d="M12 18h.01" />
                </svg>
                <span>جوال</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice('desktop')}
                className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors ${
                  previewDevice === 'desktop'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8" />
                  <path d="M12 17v4" />
                </svg>
                <span>كمبيوتر</span>
              </button>
            </div>

            {/* زر الإغلاق */}
            <button
              type="button"
              onClick={closeLiveDemo}
              aria-label="إغلاق المعاينة"
              title="إغلاق"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-rose-400/50 hover:bg-rose-500/20"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                aria-hidden="true"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* حاوية الـ iframe: عرض كامل ووضع واحد على الجوالات، وتبديل (كمبيوتر/جوال) على الشاشات الكبيرة */}
          <div className="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden bg-[#050609] p-0 lg:p-4">
            {isIframeLoading && (
              <div className="absolute inset-0 z-10 flex items-center justify-center lg:inset-4">
                <div
                  className={
                    previewDevice === 'mobile'
                      ? `h-full w-full overflow-hidden rounded-none border-0 lg:max-h-[820px] lg:w-[410px] lg:rounded-[26px] lg:border-4 lg:border-zinc-800 lg:shadow-2xl ${
                          activeDemo.id === 'layali-alsham' ? 'bg-[#131315]' : 'bg-white'
                        }`
                      : `h-full w-full overflow-hidden rounded-none lg:rounded-xl ${
                          activeDemo.id === 'layali-alsham' ? 'bg-[#131315]' : 'bg-white'
                        }`
                  }
                >
                  <SkeletonShimmerScreen isDark={activeDemo.id === 'layali-alsham'} />
                </div>
              </div>
            )}

            <div className="absolute inset-0 flex items-center justify-center lg:inset-4">
              {demoError ? (
                <div
                  dir="rtl"
                  className="mx-4 flex max-w-md flex-col items-center gap-4 rounded-2xl border border-white/10 bg-[#0D0F17] p-6 text-center text-white shadow-2xl"
                >
                  <p className="text-base font-extrabold text-white">
                    تعذر تحميل المعاينة داخل الإطار
                  </p>
                  <p className="text-sm text-zinc-300">
                    يمكنك إعادة المحاولة أو فتح النموذج مباشرة في نافذة مستقلة.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setDemoError(false);
                        setIsIframeLoading(true);
                        setRetryCount((c) => c + 1);
                      }}
                      className="min-h-[44px] cursor-pointer rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-cyan-400"
                    >
                      إعادة المحاولة
                    </button>
                    <a
                      href={activeDemo.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10"
                    >
                      فتح في نافذة مستقلة
                    </a>
                  </div>
                </div>
              ) : demoHtml ? (
                <iframe
                  ref={iframeRef}
                  key={activeDemo.id}
                  srcDoc={demoHtml}
                  title={activeDemo.title}
                  onLoad={handleIframeLoad}
                  onError={revealIframe}
                  className={`${
                    activeDemo.id === 'layali-alsham' ? 'bg-[#131315]' : 'bg-white'
                  } ${
                    isIframeLoading ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  } transition-opacity duration-200 ${
                    previewDevice === 'mobile'
                      ? 'h-full w-full rounded-none border-0 lg:max-h-[820px] lg:w-[410px] lg:rounded-[26px] lg:border-4 lg:border-zinc-800 lg:shadow-2xl'
                      : 'h-full w-full rounded-none border-0 lg:rounded-xl lg:border lg:border-white/10'
                  }`}
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
