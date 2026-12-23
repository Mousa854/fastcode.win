import type { Metadata, Viewport } from 'next';
import { Noto_Kufi_Arabic, Tajawal } from 'next/font/google';
import {
  AREA_SERVED_SCHEMA,
  KNOWS_ABOUT_SCHEMA,
  SEO_KEYWORDS_LIST,
} from '@/lib/seo-data';
import './globals.css';

const kufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-kufi',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '700', '800', '900'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
};

const SITE_URL = 'https://fastcode.win';
const DEFAULT_TITLE = 'Fast-Code | تصميم وبرمجة المواقع وتطبيقات الذكاء الاصطناعي';
const DEFAULT_DESCRIPTION =
  'نطور مواقع ويب سريعة وتطبيقات ذكية مدعومة بالذكاء الاصطناعي بأعلى معايير الأداء والتصميم العصري. استكشف مشاريع Fast-Code التفاعلية واطلب مشروعك المخصص الآن.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: '%s | Fast-Code',
  },
  description: DEFAULT_DESCRIPTION,
  keywords: SEO_KEYWORDS_LIST,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: 'Fast-Code',
    type: 'website',
    locale: 'ar_AR',
    images: [
      {
        url: '/assets/fastcode-logo.png',
        width: 877,
        height: 845,
        alt: 'شعار Fast-Code لتصميم وبرمجة المواقع والتطبيقات الذكية',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ['/assets/fastcode-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: 'Fast-Code',
      alternateName: [
        'فاست كود',
        'Web Design Syria',
        'تصميم مواقع دمشق',
        'برمجة مواقع سوريا',
      ],
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/fastcode-logo.png`,
        width: 877,
        height: 845,
      },
      image: `${SITE_URL}/assets/fastcode-logo.png`,
      description: DEFAULT_DESCRIPTION,
      telephone: '+963953583220',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'دمشق',
        addressLocality: 'دمشق',
        addressRegion: 'دمشق',
        addressCountry: 'SY',
      },
      areaServed: AREA_SERVED_SCHEMA,
      knowsAbout: KNOWS_ABOUT_SCHEMA,
      availableLanguage: ['ar', 'en'],
      priceRange: '$$',
      serviceType: [
        'تصميم وبرمجة المواقع الإلكترونية',
        'تطوير تطبيقات الويب التفاعلية',
        'تطوير تطبيقات الذكاء الاصطناعي',
        'تحسين سرعة الأداء ومحركات البحث (SEO)',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'خدمات Fast-Code الرقمية',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'تصميم وبرمجة المواقع الإلكترونية',
              description:
                'بناء مواقع سريعة ومتجاوبة بهيكلية Next.js الحديثة تركز على تجربة المستخدم وتحويل الزوار إلى عملاء.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'تطوير تطبيقات الذكاء الاصطناعي والأنظمة المخصصة',
              description:
                'دمج تقنيات الذكاء الاصطناعي التوليدي وبناء لوحات تحكم ومنصات ويب متكاملة للأعمال.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'تحسين الأداء والسيو (SEO)',
              description:
                'تحسين سرعة التحميل، بنية HTML الدلالية، وتهيئة المواقع للظهور في نتائج محركات البحث.',
            },
          },
        ],
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: '+963953583220',
        availableLanguage: ['ar', 'en'],
        url: 'https://wa.me/963953583220',
      },
      sameAs: ['https://wa.me/963953583220'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Fast-Code',
      url: SITE_URL,
      inLanguage: 'ar',
      publisher: {
        '@id': `${SITE_URL}/#business`,
      },
      description: DEFAULT_DESCRIPTION,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${kufi.variable} ${tajawal.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{function s(t,p){try{var d=Object.getOwnPropertyDescriptor(t,p);if(d&&d.get&&!d.set&&d.configurable){var g=d.get;Object.defineProperty(t,p,{get:g,set:function(v){Object.defineProperty(this,p,{value:v,writable:true,configurable:true,enumerable:true})},configurable:true,enumerable:true});return true}}catch(e){}return false}if(typeof window!=='undefined'){s(window,'fetch');if(typeof Window!=='undefined'&&Window.prototype){s(Window.prototype,'fetch')}}}catch(e){}try{if(typeof window!=='undefined'){window.addEventListener('error',function(e){if(e&&((e.filename&&(e.filename.indexOf('chrome-extension://')!==-1||e.filename.indexOf('moz-extension://')!==-1))||(e.message&&e.message.indexOf('fetch')!==-1))){e.stopImmediatePropagation();e.preventDefault();return true}},true);window.addEventListener('unhandledrejection',function(e){if(e&&e.reason&&((e.reason.stack&&(e.reason.stack.indexOf('chrome-extension://')!==-1||e.reason.stack.indexOf('moz-extension://')!==-1))||(e.reason.message&&e.reason.message.indexOf('fetch')!==-1))){e.stopImmediatePropagation();e.preventDefault()}},true)}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen w-full overflow-x-clip bg-[#0A0A0A] text-[#F3F4F6] selection:bg-purple-500/30 selection:text-white antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
