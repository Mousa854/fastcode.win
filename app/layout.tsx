import type { Metadata, Viewport } from 'next';
import { Noto_Kufi_Arabic, Tajawal } from 'next/font/google';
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

export const metadata: Metadata = {
  title: 'Fast-Code | تصميم وبرمجة المواقع وتطبيقات الذكاء الاصطناعي',
  description: 'أبني مواقع ويب ذكية وتطبيقات مدعومة بالذكاء الاصطناعي — حيث تلتقي السرعة والجمال. استكشف تصاميم ومشاريع Fast-Code واطلب تصميمك المخصص.',
  openGraph: {
    title: 'Fast-Code | تصميم وبرمجة المواقع وتطبيقات الذكاء الاصطناعي',
    description: 'أبني مواقع ويب ذكية وتطبيقات مدعومة بالذكاء الاصطناعي — حيث تلتقي السرعة والجمال.',
    type: 'website',
    locale: 'ar_AR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fast-Code | تصميم وبرمجة المواقع وتطبيقات الذكاء الاصطناعي',
    description: 'أبني مواقع ويب ذكية وتطبيقات مدعومة بالذكاء الاصطناعي — حيث تلتقي السرعة والجمال.',
  },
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
