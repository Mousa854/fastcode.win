import type { MetadataRoute } from 'next';

const BASE_URL = 'https://fastcode.win';

const ROUTES: Array<{
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
}> = [
  {
    path: '',
    changeFrequency: 'weekly',
    priority: 1.0,
  },
  {
    path: '/blog/web-design-companies-syria',
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  {
    path: '/projects/mustaqbal-academy',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/demos/layali-alsham.html',
    changeFrequency: 'monthly',
    priority: 0.6,
  },
  {
    path: '/demos/jeel-alamal.html',
    changeFrequency: 'monthly',
    priority: 0.6,
  },
  {
    path: '/demos/sham-orthopedic.html',
    changeFrequency: 'monthly',
    priority: 0.6,
  },
  {
    path: '/demos/al-qafilah.html',
    changeFrequency: 'monthly',
    priority: 0.6,
  },
  {
    path: '/demos/jasmine-palace.html',
    changeFrequency: 'monthly',
    priority: 0.6,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
