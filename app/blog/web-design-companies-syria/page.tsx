import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Globe,
  MapPin,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  SYRIA_COMPANIES_DIRECTORY,
  SYRIA_GOVERNORATES,
} from '@/lib/seo-data';

const SITE_URL = 'https://fastcode.win';
const PAGE_PATH = '/blog/web-design-companies-syria';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_TITLE = 'دليل شركات تصميم المواقع والحلول البرمجية في دمشق وسوريا';
const PAGE_DESCRIPTION =
  'دليل موضوعي شامل لشركات تصميم المواقع والحلول البرمجية في دمشق وحلب واللاذقية وطرطوس وباقي محافظات سوريا، مع معايير اختيار الشريك التقني الأنسب لمشروعك.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: `${PAGE_TITLE} | Fast-Code`,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Fast-Code',
    type: 'article',
    locale: 'ar_AR',
    images: [
      {
        url: '/assets/fastcode-logo.png',
        width: 877,
        height: 845,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | Fast-Code`,
    description: PAGE_DESCRIPTION,
    images: ['/assets/fastcode-logo.png'],
  },
};

const ARTICLE_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      inLanguage: 'ar',
      author: {
        '@type': 'Organization',
        name: 'Fast-Code',
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fast-Code',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/fastcode-logo.png`,
        },
      },
      mainEntityOfPage: PAGE_URL,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'الرئيسية',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: PAGE_TITLE,
          item: PAGE_URL,
        },
      ],
    },
  ],
};

const SELECTION_CRITERIA = [
  {
    title: 'سرعة الأداء وتوافق الشبكات',
    text: 'الموقع الناجح في السوق السوري يجب أن يفتح بسرعة على الجوال والاتصالات المحدودة عبر ضغط الصور وتقنيات التحميل التدريجي وهيكلة Next.js الحديثة.',
  },
  {
    title: 'وضوح الأسعار وتفاصيل التسليم',
    text: 'اطلب عرضاً مفصلاً يوضّح تكلفة التصميم والبرمجة، الدومين (.sy أو .com)، الاستضافة أو VPS، الإيميلات الرسمية، وما تشمله فترة الصيانة.',
  },
  {
    title: 'السيو وبنية الكود الدلالية',
    text: 'تأكد من أن الموقع يضم خريطة sitemap.xml، ملف robots.txt، بيانات منظمة Schema، وتدرج عناوين صحيح حتى يتصدر نتائج البحث في جوجل.',
  },
  {
    title: 'الأمان والملكية الكاملة',
    text: 'تفعيل شهادة أمان SSL، الحماية من الاختراق، وتسليمك ملكية الدومين والاستضافة وكود المشروع أو لوحة الإدارة بشكل شفاف.',
  },
];

const FASTCODE_ADVANTAGES = [
  {
    icon: Zap,
    title: 'أداء فائق على الجوال',
    text: 'نطوّر بـ React وNext.js وTypeScript لتحقيق سرعة استجابة عالية وتجربة سلسلة في جميع المحافظات.',
  },
  {
    icon: Cpu,
    title: 'دمج عملي للذكاء الاصطناعي',
    text: 'بناء مواقع ذكية، شات بوت للرد العربي التلقائي، وأتمتة طلبات العملاء عبر الويب وواتساب.',
  },
  {
    icon: ShieldCheck,
    title: 'أسعار مدروسة وبلا رسوم خفية',
    text: 'بفضل أتمتة خطوات التطوير الحديثة، نختصر الوقت والتكلفة لتناسب المشاريع الناشئة والمتوسطة.',
  },
  {
    icon: Globe,
    title: 'جاهزية كاملة للسيو (SEO)',
    text: 'بيانات منظمة، سرعة ممتازة، وبنية محتوى مهيأة لأرشفة وإشهار موقعك في جوجل منذ اليوم الأول.',
  },
];

export default function SyriaWebDesignCompaniesGuidePage() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#07070B] text-[#F3F4F6] selection:bg-purple-500/30 selection:text-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSON_LD) }}
      />

      {/* شريط تنقل علوي */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07070B]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-kufi text-xs font-bold text-cyan-300 transition-colors hover:text-cyan-200 sm:text-sm"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
            <span>العودة إلى Fast-Code</span>
          </Link>

          <nav aria-label="روابط المقال" className="hidden items-center gap-5 text-xs text-zinc-300 sm:flex">
            <a href="#criteria" className="transition-colors hover:text-white">
              معايير الاختيار
            </a>
            <a href="#directory" className="transition-colors hover:text-white">
              دليل الشركات
            </a>
            <a href="#why-fastcode" className="transition-colors hover:text-white">
              لماذا Fast-Code
            </a>
          </nav>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-l from-purple-600 to-cyan-500 px-3.5 py-2 font-kufi text-xs font-bold text-white transition-transform hover:scale-[1.02]"
          >
            <span>اطلب مشروعك</span>
            <ArrowLeft className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <article className="space-y-12">
          {/* رأس المقال */}
          <header className="space-y-5 border-b border-white/10 pb-8 text-right">
            <nav aria-label="مسار التنقل" className="text-xs text-zinc-400">
              <Link href="/" className="hover:text-cyan-300">
                الرئيسية
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span className="text-zinc-200">دليل شركات تصميم المواقع في سوريا</span>
            </nav>

            <p className="inline-flex items-center gap-1.5 font-kufi text-xs font-bold text-cyan-300">
              <Sparkles className="size-3.5" aria-hidden="true" />
              <span>دليل مرجعي شامل · Web Development Syria</span>
            </p>

            <h1 className="text-balance font-kufi text-2xl font-black leading-[1.4] text-white sm:text-4xl lg:text-[2.6rem]">
              {PAGE_TITLE}
            </h1>

            <p className="font-tajawal text-sm leading-8 text-zinc-300 sm:text-base">
              يشهد سوق تكنولوجيا المعلومات وتصميم المواقع الإلكترونية في سوريا تنوّعاً لافتاً بين
              شركات البرمجة التقليدية، ووكالات التصميم الحديثة، وفرق التطوير المستقلة التي تخدم
              العملاء في دمشق (من البحصة والمزة وكفرسوسة إلى الشعلان وباب توما وجرمانا) وبقية
              المحافظات: {SYRIA_GOVERNORATES.slice(2).join('، ')}. يجمع هذا الدليل الموضوعي أبرز
              الأسماء والمراكز البرمجية المعروفة محلياً، ويضع بين يديك معايير عملية لاختيار الجهة
              الأنسب لبناء موقعك أو متجرك الإلكتروني أو تطبيق الويب الخاص بك.
            </p>
          </header>

          {/* معايير الاختيار */}
          <section id="criteria" aria-labelledby="criteria-heading" className="space-y-5">
            <h2
              id="criteria-heading"
              className="font-kufi text-xl font-extrabold text-white sm:text-2xl"
            >
              كيف تختار أفضل شركة تصميم مواقع أو مبرمج في دمشق وسوريا؟
            </h2>
            <p className="font-tajawal text-sm leading-8 text-zinc-300 sm:text-base">
              قبل مقارنة أسعار تصميم المواقع وتكلفة إنشاء موقع إلكتروني، يجدر بك تقييم الجهة
              المطوّرة بناءً على التقنيات المستخدمة (مثل React وNext.js وNode.js وLaravel وPHP
              وPython وWordPress وWooCommerce وShopify)، وسرعة الدعم الفني بعد الإطلاق، ومدى توافق
              الموقع مع السيو (SEO Friendly) وأرشفة جوجل.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SELECTION_CRITERIA.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#0E1017] p-5"
                >
                  <h3 className="flex items-center gap-2 font-kufi text-sm font-bold text-cyan-300 sm:text-base">
                    <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="mt-2 font-tajawal text-xs leading-7 text-zinc-300 sm:text-sm">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* دليل الشركات حسب المحافظات */}
          <section id="directory" aria-labelledby="directory-heading" className="space-y-6">
            <div className="space-y-2.5">
              <h2
                id="directory-heading"
                className="font-kufi text-xl font-extrabold text-white sm:text-2xl"
              >
                أبرز شركات ومراكز البرمجة وتصميم المواقع في المحافظات السورية
              </h2>
              <p className="font-tajawal text-sm leading-8 text-zinc-300 sm:text-base">
                تتنوّع اختصاصات الشركات والمراكز المدرجة أدناه بين برمجة المواقع الخاصة، الأنظمة
                المحاسبية والإدارية، تصميم المتاجر، حجز الدومين والاستضافة، والتسويق الرقمي. يُذكر
                كل اسم هنا بشكل موضوعي لمساعدة صاحب العمل على استكشاف الخيارات المتاحة في السوق
                السوري (مع التوصية بالتحقق المباشر من نطاق الخدمات والأسعار الحالية لكل جهة).
              </p>
            </div>

            <div className="space-y-5">
              {SYRIA_COMPANIES_DIRECTORY.map((group) => (
                <section
                  key={group.id}
                  aria-labelledby={group.id}
                  className="rounded-2xl border border-white/10 bg-[#0E1017] p-5 sm:p-6"
                >
                  <h3
                    id={group.id}
                    className="flex items-center gap-2 font-kufi text-base font-bold text-white sm:text-lg"
                  >
                    <Building2 className="size-5 shrink-0 text-purple-300" aria-hidden="true" />
                    <span>{group.region}</span>
                  </h3>
                  <p className="mt-2 font-tajawal text-xs leading-7 text-zinc-400 sm:text-sm">
                    {group.intro}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                    {group.companies.map((company) => (
                      <li
                        key={company}
                        className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2 font-tajawal text-xs text-zinc-200 sm:text-[13px]"
                      >
                        <MapPin
                          className="size-3.5 shrink-0 text-cyan-400/80"
                          aria-hidden="true"
                        />
                        <span>{company}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          {/* أنواع المشاريع المطلوبة في السوق السوري */}
          <section aria-labelledby="project-types-heading" className="space-y-4">
            <h2
              id="project-types-heading"
              className="font-kufi text-xl font-extrabold text-white sm:text-2xl"
            >
              الفرق بين الحلول التقليدية وتطبيقات الويب الحديثة
            </h2>
            <p className="font-tajawal text-sm leading-8 text-zinc-300 sm:text-base">
              عند طلب عمل موقع إلكتروني أو تركيب موقع لشركة عقارات أو عيادة طبية أو مكتب محاماة أو
              شركة سياحة أو منيو إلكتروني QR للمطاعم، يختار البعض قوالب جاهزة مثل WordPress و
              WooCommerce لسرعة الإطلاق الأولي، بينما تفضّل الشركات الطموحة برمجة مخصصة Full-Stack
              (تطوير Front-End وBack-End وقواعد بيانات MySQL وبناء APIs) أو منصات تعليمية LMS
              ومواقع SPA وPWA لضمان سرعة أعلى وتخصيص كامل يواكب النمو المستقبلي.
            </p>
          </section>

          {/* لماذا Fast-Code */}
          <section
            id="why-fastcode"
            aria-labelledby="why-fastcode-heading"
            className="space-y-6 rounded-3xl border border-cyan-500/25 bg-gradient-to-br from-[#0F1320] via-[#0E1017] to-[#171123] p-6 sm:p-8"
          >
            <div className="space-y-2">
              <p className="font-kufi text-xs font-bold text-cyan-300">
                مقارنة القيمة · لماذا يختار العملاء Fast-Code؟
              </p>
              <h2
                id="why-fastcode-heading"
                className="font-kufi text-xl font-extrabold text-white sm:text-2xl"
              >
                كيف تقدّم Fast-Code تجربة مختلفة عن الأساليب التقليدية؟
              </h2>
              <p className="font-tajawal text-sm leading-8 text-zinc-300 sm:text-base">
                تركّز Fast-Code على تسخير تقنيات الذكاء الاصطناعي الحديثة وهيكلة Next.js لتسليم
                مواقع أسرع وأجمل وبتكلفة مدروسة، مع التزام واضح بمعايير السيو، حماية البيانات،
                والدعم المستمر للشركات والأفراد في دمشق وسائر المحافظات السورية.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FASTCODE_ADVANTAGES.map((adv) => {
                const Icon = adv.icon;
                return (
                  <div
                    key={adv.title}
                    className="rounded-2xl border border-white/10 bg-black/30 p-4"
                  >
                    <div className="flex items-center gap-2.5 text-white">
                      <Icon className="size-4 text-cyan-300" aria-hidden="true" />
                      <h3 className="font-kufi text-sm font-bold">{adv.title}</h3>
                    </div>
                    <p className="mt-2 font-tajawal text-xs leading-7 text-zinc-300 sm:text-sm">
                      {adv.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-purple-600 to-cyan-500 px-6 py-3 font-kufi text-xs font-bold text-white transition-transform hover:scale-[1.02] sm:text-sm"
              >
                <span>اطلب عرض سعر مخصص لمشروعك</span>
                <ArrowLeft className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#showcase"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 font-kufi text-xs font-bold text-white transition-colors hover:bg-white/[0.08] sm:text-sm"
              >
                <span>استكشف نماذجنا الحية</span>
              </Link>
            </div>
          </section>
        </article>
      </main>

      <footer className="border-t border-white/10 bg-[#070708] px-4 py-6 text-center text-xs text-zinc-400">
        <p>
          © {new Date().getFullYear()} fastcode.win — تصميم وبرمجة المواقع وتطبيقات الذكاء
          الاصطناعي في دمشق وسوريا.
        </p>
      </footer>
    </div>
  );
}
