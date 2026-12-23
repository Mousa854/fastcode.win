import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export interface ShowcaseScreen {
  label: string;
  src: string;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  screens?: ShowcaseScreen[];
  demoUrl?: string;
  badge?: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'showcase-projects.json');

const DEFAULT_PROJECTS: ShowcaseProject[] = [
  {
    id: 'proj-mustaqbal-academy',
    title: 'أكاديمية المستقبل — منصة تعليمية متكاملة',
    category: 'مواقع شركات',
    description:
      'موقع مؤسسي متكامل يضم معرض ابتكارات الطلاب، المسارات الأكاديمية العالمية، وجولة تفاعلية في المرافق.',
    imageUrl: '/assets/aistudio/screen_67aeb02f.png',
    screens: [
      {
        label: 'معرض الابتكارات والمشاريع',
        src: '/assets/aistudio/screen_67aeb02f.png',
      },
      {
        label: 'البرامج والمسارات الأكاديمية',
        src: '/assets/aistudio/screen_2_cf22ec1d.png',
      },
      {
        label: 'المرافق والبيئة المدرسية',
        src: '/assets/aistudio/screen_1_b253e8a2.png',
      },
    ],
    demoUrl: '/projects/mustaqbal-academy',
    badge: '3 صفحات تفاعلية',
    createdAt: '2026-11-24T18:00:00.000Z',
  },
  {
    id: 'proj-nextstore-ai',
    title: 'متجر نكست الذكي — NextStore AI',
    category: 'متاجر إلكترونية',
    description:
      'متجر إلكتروني فائق السرعة يدعم البحث الدلالي، التوصيات بالذكاء الاصطناعي، وبوابات الدفع الفوري.',
    imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=900&auto=format&fit=crop&q=80',
    screens: [
      {
        label: 'الواجهة الرئيسية وسلة الشراء الفورية',
        src: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&auto=format&fit=crop&q=80',
      },
      {
        label: 'محرك التوصيات والبحث الذكي',
        src: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&auto=format&fit=crop&q=80',
      },
    ],
    demoUrl: '#contact',
    badge: 'متجر 1:1 ذكي',
    createdAt: '2026-11-24T17:00:00.000Z',
  },
  {
    id: 'proj-roaa-capital',
    title: 'منصة رؤى المالية والمؤسسية — Roaa Capital',
    category: 'مواقع شركات',
    description:
      'بوابة رقمية فاخرة لشركات الاستثمار والاستشارات المالية مع نظام حجز اجتماعات ومؤشرات نمو تفاعلية.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=80',
    screens: [
      {
        label: 'البوابة المؤسسية الفاخرة',
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
      },
      {
        label: 'لوحة التحليلات ودراسات الجدوى',
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=80',
      },
    ],
    demoUrl: '#contact',
    badge: 'موقع مؤسسي فاخر',
    createdAt: '2026-11-24T16:00:00.000Z',
  },
];

function ensureDataFile(): ShowcaseProject[] {
  try {
    if (typeof process === 'undefined' || !fs || typeof fs.existsSync !== 'function') {
      return DEFAULT_PROJECTS;
    }
    if (!fs.existsSync(DATA_DIR)) {
      try {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      } catch {
        return DEFAULT_PROJECTS;
      }
    }
    if (!fs.existsSync(DATA_FILE)) {
      try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_PROJECTS, null, 2), 'utf-8');
      } catch {
        // Read-only filesystem in Cloudflare Workers / serverless
      }
      return DEFAULT_PROJECTS;
    }
    const content = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return DEFAULT_PROJECTS;
  } catch {
    return DEFAULT_PROJECTS;
  }
}

function saveDataFile(projects: ShowcaseProject[]): boolean {
  try {
    if (typeof process === 'undefined' || !fs || typeof fs.writeFileSync !== 'function') {
      return false;
    }
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(projects, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Failed to write showcase-projects file:', err);
    return false;
  }
}

// GET /api/showcase - جلب المشاريع المعروضة
export async function GET() {
  const projects = ensureDataFile();
  return NextResponse.json(
    { projects, count: projects.length },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    },
  );
}

// POST /api/showcase - إضافة مشروع جديد بنسبة 1:1
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, any>;
    if (!body || !body.title || !body.imageUrl) {
      return NextResponse.json(
        { error: 'عنوان المشروع وصورة 1:1 مطلوبان.' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } },
      );
    }

    const projects = ensureDataFile();
    const newProject: ShowcaseProject = {
      id: `proj-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: body.title.trim(),
      category: body.category?.trim() || 'مواقع ويب',
      description: body.description?.trim() || '',
      imageUrl: body.imageUrl,
      screens: Array.isArray(body.screens) ? body.screens : undefined,
      demoUrl: body.demoUrl?.trim() || '',
      badge: body.badge?.trim() || 'جديد 1:1',
      createdAt: new Date().toISOString(),
    };

    projects.unshift(newProject);
    saveDataFile(projects);

    return NextResponse.json(
      { success: true, project: newProject, count: projects.length },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch (err) {
    console.error('Error in POST /api/showcase:', err);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء حفظ المشروع.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}

// DELETE /api/showcase - حذف مشروع
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'معرّف المشروع مطلوب.' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } },
      );
    }

    const projects = ensureDataFile();
    const filtered = projects.filter((p) => p.id !== id);
    saveDataFile(filtered);

    return NextResponse.json(
      { success: true, count: filtered.length },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch (err) {
    console.error('Error in DELETE /api/showcase:', err);
    return NextResponse.json(
      { error: 'فشل في حذف المشروع.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
