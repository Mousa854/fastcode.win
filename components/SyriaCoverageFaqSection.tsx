import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Code2,
  Globe,
  HelpCircle,
  MapPin,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  FAQ_JSON_LD,
  SERVICE_CLUSTERS,
  SYRIA_GOVERNORATES,
  SYRIA_REGIONS,
  type ServiceCluster,
} from '@/lib/seo-data';

const ACCENT_STYLES: Record<
  ServiceCluster['accent'],
  { border: string; badge: string; icon: string; dot: string }
> = {
  cyan: {
    border: 'border-cyan-500/20 hover:border-cyan-400/45',
    badge: 'text-cyan-300',
    icon: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
    dot: 'text-cyan-400',
  },
  purple: {
    border: 'border-purple-500/25 hover:border-purple-400/45',
    badge: 'text-purple-300',
    icon: 'border-purple-400/30 bg-purple-500/15 text-purple-300',
    dot: 'text-purple-400',
  },
  emerald: {
    border: 'border-emerald-500/20 hover:border-emerald-400/45',
    badge: 'text-emerald-300',
    icon: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
    dot: 'text-emerald-400',
  },
  pink: {
    border: 'border-pink-500/20 hover:border-pink-400/45',
    badge: 'text-pink-300',
    icon: 'border-pink-400/30 bg-pink-500/15 text-pink-300',
    dot: 'text-pink-400',
  },
};

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case 'websites-design':
      return <Globe className="size-5" aria-hidden="true" />;
    case 'ecommerce-sectors':
      return <ShoppingBag className="size-5" aria-hidden="true" />;
    case 'fullstack-ai':
      return <Code2 className="size-5" aria-hidden="true" />;
    default:
      return <ShieldCheck className="size-5" aria-hidden="true" />;
  }
}

export default function SyriaCoverageFaqSection() {
  return (
    <div className="w-full bg-[#07070B] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      {/* 1. خدمات تصميم وبرمجة المواقع في سوريا ودمشق */}
      <section
        id="services-syria"
        aria-labelledby="services-syria-heading"
        className="relative border-t border-white/[0.08] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 scroll-mt-[68px] sm:scroll-mt-[84px]"
      >
        <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <p className="font-kufi text-xs font-bold tracking-wide text-cyan-300 sm:text-sm">
              خدماتنا التقنية · Web Design &amp; Development Syria
            </p>
            <h2
              id="services-syria-heading"
              className="text-balance font-kufi text-2xl font-extrabold leading-[1.35] text-white sm:text-3xl lg:text-[2.45rem]"
            >
              تصميم وبرمجة مواقع إلكترونية ومتاجر وتطبيقات في دمشق وسوريا
            </h2>
            <p className="font-tajawal text-sm leading-relaxed text-zinc-300 sm:text-base">
              سواء كنت تبحث عن شركة برمجة أو مبرمج مواقع في دمشق لعمل موقع تعريفي سريع، أو فتح
              متجر إلكتروني، أو تطوير نظام ويب مخصص بالذكاء الاصطناعي؛ تجمع Fast-Code بين وضوح
              الفكرة، سرعة الأداء، وتجربة استخدام مدروسة تحوّل الزوار إلى عملاء.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6">
            {SERVICE_CLUSTERS.map((cluster) => {
              const style = ACCENT_STYLES[cluster.accent];
              return (
                <article
                  key={cluster.id}
                  className={`flex h-full flex-col gap-4 rounded-2xl border bg-[#0E1017]/95 p-5 sm:p-6 transition-colors ${style.border}`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${style.icon}`}
                    >
                      <ServiceIcon id={cluster.id} />
                    </div>
                    <div className="min-w-0">
                      <p
                        dir="ltr"
                        className={`text-right font-mono text-[11px] font-semibold ${style.badge}`}
                      >
                        {cluster.subtitle}
                      </p>
                      <h3 className="mt-1 font-kufi text-base font-bold leading-snug text-white sm:text-lg">
                        {cluster.title}
                      </h3>
                    </div>
                  </div>

                  <p className="font-tajawal text-sm leading-relaxed text-zinc-300">
                    {cluster.description}
                  </p>

                  <ul className="mt-auto space-y-2 border-t border-white/[0.07] pt-3.5 text-xs text-zinc-200 sm:text-sm">
                    {cluster.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`mt-0.5 size-4 shrink-0 ${style.dot}`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. نطاق خدماتنا في سوريا ودمشق */}
      <section
        id="coverage"
        aria-labelledby="coverage-heading"
        className="relative border-t border-white/[0.08] bg-[#0A0A0E] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 scroll-mt-[68px] sm:scroll-mt-[84px]"
      >
        <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
          <header className="mx-auto max-w-3xl space-y-3 text-center">
            <p className="inline-flex items-center gap-1.5 font-kufi text-xs font-bold text-purple-300 sm:text-sm">
              <MapPin className="size-4 text-cyan-400" aria-hidden="true" />
              <span>تغطية جغرافية شاملة · سوريا ودمشق</span>
            </p>
            <h2
              id="coverage-heading"
              className="text-balance font-kufi text-2xl font-extrabold leading-[1.35] text-white sm:text-3xl lg:text-[2.35rem]"
            >
              نطاق خدماتنا في سوريا ودمشق
            </h2>
            <p className="font-tajawal text-sm leading-relaxed text-zinc-300 sm:text-base">
              ننفّذ مشاريع تصميم وبرمجة المواقع وحجز الدومين والاستضافة والصيانة للعملاء في{' '}
              {SYRIA_GOVERNORATES.slice(0, -1).join('، ')} و{SYRIA_GOVERNORATES.at(-1)} — سواء عبر
              التنسيق المباشر في دمشق أو العمل الاحترافي عن بُعد مع جميع المدن والبلدات.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SYRIA_REGIONS.map((region) => (
              <article
                key={region.id}
                className={`rounded-2xl border border-white/10 bg-[#10121A] p-5 ${
                  region.id === 'damascus' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <h3 className="font-kufi text-sm font-bold text-cyan-300 sm:text-base">
                  {region.title}
                </h3>
                <p className="mt-1.5 font-tajawal text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                  {region.summary}
                </p>
                <p className="mt-3 font-tajawal text-xs leading-7 text-zinc-200 sm:text-[13px]">
                  {region.locations.join(' · ')}
                </p>
              </article>
            ))}
          </div>

          <aside className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-cyan-500/25 bg-gradient-to-l from-cyan-950/35 via-[#0E1017] to-purple-950/35 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                <BookOpen className="size-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-kufi text-sm font-bold text-white sm:text-base">
                  دليل شركات تصميم المواقع والحلول البرمجية في دمشق وسوريا
                </h3>
                <p className="mt-1 font-tajawal text-xs text-zinc-300 sm:text-sm">
                  تعرّف بموضوعية على أبرز الشركات والمراكز البرمجية في المحافظات السورية ومعايير
                  اختيار الشريك التقني الأنسب لمشروعك.
                </p>
              </div>
            </div>
            <Link
              href="/blog/web-design-companies-syria"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-cyan-500 px-5 py-2.5 font-kufi text-xs font-extrabold text-slate-950 transition-colors hover:bg-cyan-400 sm:text-sm"
            >
              <span>اقرأ الدليل الكامل</span>
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      {/* 3. الأسئلة الشائعة FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="relative border-t border-white/[0.08] bg-[#07070B] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 scroll-mt-[68px] sm:scroll-mt-[84px]"
      >
        <div className="mx-auto max-w-4xl space-y-8 sm:space-y-10">
          <header className="space-y-3 text-center">
            <p className="inline-flex items-center gap-1.5 font-kufi text-xs font-bold text-cyan-300 sm:text-sm">
              <HelpCircle className="size-4 text-purple-300" aria-hidden="true" />
              <span>إجابات واضحة ومباشرة</span>
            </p>
            <h2
              id="faq-heading"
              className="text-balance font-kufi text-2xl font-extrabold leading-[1.35] text-white sm:text-3xl lg:text-[2.25rem]"
            >
              الأسئلة الشائعة حول تصميم المواقع والبرمجة في سوريا
            </h2>
            <p className="mx-auto max-w-2xl font-tajawal text-sm leading-relaxed text-zinc-300 sm:text-base">
              كل ما تحتاج معرفته قبل بدء عمل موقعك الإلكتروني: من حجز الدومين وأسعار التصميم إلى
              تقنيات Next.js والذكاء الاصطناعي والسيو.
            </p>
          </header>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className="group rounded-2xl border border-white/10 bg-[#0E1017] transition-colors open:border-cyan-500/35"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-right font-kufi text-sm font-bold text-white sm:text-[15px] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="size-4 shrink-0 text-cyan-300 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-white/[0.06] px-5 py-4 font-tajawal text-sm leading-7 text-zinc-300">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
