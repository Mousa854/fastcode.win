import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';
import SyriaCoverageFaqSection from '@/components/SyriaCoverageFaqSection';

const PAGE_URL = 'https://fastcode.win';
const PAGE_TITLE = 'Fast-Code | تصميم وبرمجة المواقع السريعة والتطبيقات الذكية';
const PAGE_DESCRIPTION =
  'Fast-Code استوديو رقمي لتصميم وبرمجة المواقع السريعة والتطبيقات الذكية في سورية والعالم العربي. تصفح نماذجنا التفاعلية الحية واطلب عرض سعر مخصص خلال 24 ساعة.';

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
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
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/assets/fastcode-logo.png'],
  },
};

export default function HomePage() {
  return <HomePageClient seoSection={<SyriaCoverageFaqSection />} />;
}
