import type { Metadata } from 'next';
import MustaqbalAcademyClient from './MustaqbalAcademyClient';

const PAGE_PATH = '/projects/mustaqbal-academy';
const PAGE_URL = `https://fastcode.win${PAGE_PATH}`;
const PAGE_TITLE = 'أكاديمية المستقبل الأهلية — معاينة مشروع تعليمي متكامل';
const PAGE_DESCRIPTION =
  'معاينة حية لمشروع أكاديمية المستقبل الأهلية من تنفيذ Fast-Code، ويضم ثلاث صفحات تفاعلية لمعرض الابتكارات، المسارات الأكاديمية، والمرافق المدرسية مع حجز زيارة.';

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
        url: '/assets/mustaqbal/campus-hero-360.jpg',
        width: 1200,
        height: 675,
        alt: 'مرافق أكاديمية المستقبل الأهلية — معاينة حية من Fast-Code',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | Fast-Code`,
    description: PAGE_DESCRIPTION,
    images: ['/assets/mustaqbal/campus-hero-360.jpg'],
  },
};

export default function MustaqbalAcademyPreviewPage() {
  return <MustaqbalAcademyClient />;
}
