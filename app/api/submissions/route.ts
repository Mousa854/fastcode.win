import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { ProjectSubmission, SAMPLE_SUBMISSIONS } from '@/lib/submissions';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'private, no-store, max-age=0',
};

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'submissions.json');

const ALLOWED_REQUEST_TYPES = new Set<ProjectSubmission['requestType']>([
  'موقع إنترنت',
  'تطبيق جوال',
  'موقع وتطبيق معاً',
]);
const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,80}$/;

function isDevRouteEnabled(): boolean {
  return process.env.NODE_ENV === 'development';
}

function disabledInProductionResponse() {
  return NextResponse.json(
    {
      error:
        'تم إيقاف نقطة النهاية المحلية /api/submissions في بيئة الإنتاج. Cloud Firestore هي المصدر الوحيد المعتمد للطلبات.',
    },
    { status: 410, headers: NO_STORE_HEADERS },
  );
}

function ensureDataFile(): ProjectSubmission[] {
  try {
    if (typeof process === 'undefined' || !fs || typeof fs.existsSync !== 'function') {
      return [];
    }
    if (!fs.existsSync(DATA_DIR)) {
      try {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      } catch {
        return [];
      }
    }
    if (!fs.existsSync(DATA_FILE)) {
      try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(SAMPLE_SUBMISSIONS, null, 2), 'utf-8');
      } catch {
        // Read-only filesystem in Cloudflare Workers
      }
      return SAMPLE_SUBMISSIONS;
    }
    const content = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch {
    return [];
  }
}

function saveDataFile(submissions: ProjectSubmission[]): boolean {
  try {
    if (typeof process === 'undefined' || !fs || typeof fs.writeFileSync !== 'function') {
      return false;
    }
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Failed to write submissions file:', err);
    return false;
  }
}

/**
 * DEPRECATED / DEV-ONLY: Frontend components now read & write directly to Cloud Firestore
 * as the Single Source of Truth across production (Cloudflare Workers) and localhost.
 */
export async function GET(req: NextRequest) {
  if (!isDevRouteEnabled()) {
    return disabledInProductionResponse();
  }

  const { searchParams } = new URL(req.url);

  const rawPage = Number.parseInt(searchParams.get('page') || '1', 10);
  const page = Number.isFinite(rawPage) ? Math.max(1, rawPage) : 1;

  const rawLimit = Number.parseInt(searchParams.get('limit') || '20', 10);
  const limit = Number.isFinite(rawLimit) ? Math.min(50, Math.max(1, rawLimit)) : 20;

  const q = (searchParams.get('q') || '').trim().toLowerCase();
  const type = (searchParams.get('type') || '').trim();

  const allSubmissions = ensureDataFile();

  const counts = {
    all: allSubmissions.length,
    website: allSubmissions.filter((s) => s.requestType === 'موقع إنترنت').length,
    mobile: allSubmissions.filter((s) => s.requestType === 'تطبيق جوال').length,
    both: allSubmissions.filter((s) => s.requestType === 'موقع وتطبيق معاً').length,
  };

  const filtered = allSubmissions.filter((sub) => {
    const matchesType = !type || type === 'all' || sub.requestType === type;
    if (!matchesType) return false;

    if (!q) return true;
    return (
      sub.name.toLowerCase().includes(q) ||
      sub.whatsappNumber.toLowerCase().includes(q) ||
      (sub.projectName || '').toLowerCase().includes(q) ||
      (sub.projectType || '').toLowerCase().includes(q)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    const aTime = new Date(a.createdAt).getTime() || 0;
    const bTime = new Date(b.createdAt).getTime() || 0;
    if (bTime !== aTime) return bTime - aTime;
    return b.id > a.id ? 1 : b.id < a.id ? -1 : 0;
  });

  const total = sorted.length;
  const start = (page - 1) * limit;
  const submissions = sorted.slice(start, start + limit);
  const hasMore = page * limit < total;

  return NextResponse.json(
    {
      submissions,
      total,
      page,
      limit,
      hasMore,
      counts,
    },
    { headers: NO_STORE_HEADERS },
  );
}

export async function POST(req: NextRequest) {
  if (!isDevRouteEnabled()) {
    return disabledInProductionResponse();
  }

  try {
    const body = ((await req.json()) || {}) as Record<string, any>;
    const rawName = typeof body.name === 'string' ? body.name.trim() : '';
    const rawWhatsapp = typeof body.whatsappNumber === 'string' ? body.whatsappNumber.trim() : '';
    if (!rawName || !rawWhatsapp) {
      return NextResponse.json(
        { error: 'الاسم ورقم الواتساب مطلوبان لإرسال الطلب.' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const requestType: ProjectSubmission['requestType'] = ALLOWED_REQUEST_TYPES.has(body.requestType)
      ? body.requestType
      : 'موقع وتطبيق معاً';

    const providedId = typeof body.id === 'string' ? body.id.trim() : '';
    const safeId = SAFE_ID_RE.test(providedId)
      ? providedId
      : `sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const clip = (val: unknown, max: number, fallback = '') =>
      typeof val === 'string' ? val.trim().slice(0, max) : fallback;

    const currentSubmissions = ensureDataFile();
    const newSubmission: ProjectSubmission = {
      id: safeId,
      createdAt:
        typeof body.createdAt === 'string' && !Number.isNaN(Date.parse(body.createdAt))
          ? body.createdAt
          : new Date().toISOString(),
      name: rawName.slice(0, 120),
      whatsappNumber: rawWhatsapp.slice(0, 32),
      countryCode: clip(body.countryCode, 10, '+963'),
      phoneNumber: clip(body.phoneNumber, 32),
      projectType: clip(body.projectType, 120, 'عام') || 'عام',
      projectName: clip(body.projectName, 160, 'مشروع جديد') || 'مشروع جديد',
      logoBase64:
        typeof body.logoBase64 === 'string' &&
        /^data:image\/(png|jpe?g|webp|gif|svg\+xml);base64,/i.test(body.logoBase64)
          ? body.logoBase64
          : '',
      logoUrl: '',
      logoFileName: clip(body.logoFileName, 200),
      socialLinks: {
        facebook: clip(body.socialLinks?.facebook, 300),
        instagram: clip(body.socialLinks?.instagram, 300),
        telegram: clip(body.socialLinks?.telegram, 300),
      },
      requestType,
      projectDescription: clip(body.projectDescription, 4000),
      voiceAudioBase64:
        typeof body.voiceAudioBase64 === 'string' &&
        /^data:audio\/[a-z0-9.+-]+(?:;codecs=[^;]+)?;base64,/i.test(body.voiceAudioBase64)
          ? body.voiceAudioBase64
          : '',
      voiceAudioUrl: '',
      voiceDurationSeconds:
        typeof body.voiceDurationSeconds === 'number' && Number.isFinite(body.voiceDurationSeconds)
          ? Math.max(0, Math.min(600, Math.round(body.voiceDurationSeconds)))
          : 0,
      status: 'جديد',
    };

    const updated = [newSubmission, ...currentSubmissions.filter((s) => s.id !== safeId)];
    const saved = saveDataFile(updated);
    if (!saved) {
      return NextResponse.json(
        { error: 'فشل حفظ البيانات على نظام الملفات المحلي.' },
        { status: 500, headers: NO_STORE_HEADERS },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'تم إرسال طلبك وتسجيله محلياً (dev-only).',
        submission: newSubmission,
      },
      { headers: NO_STORE_HEADERS },
    );
  } catch (error) {
    console.error('Error in POST /api/submissions:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء معالجة الطلب.' },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isDevRouteEnabled()) {
    return disabledInProductionResponse();
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'المعرف مطلوب للحذف' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const current = ensureDataFile();
    const filtered = current.filter((s) => s.id !== id);
    const saved = saveDataFile(filtered);
    if (!saved) {
      return NextResponse.json(
        { error: 'فشل تحديث ملف البيانات المحلي.' },
        { status: 500, headers: NO_STORE_HEADERS },
      );
    }

    return NextResponse.json(
      { success: true, remaining: filtered.length },
      { headers: NO_STORE_HEADERS },
    );
  } catch (error) {
    console.error('Error in DELETE /api/submissions:', error);
    return NextResponse.json(
      { error: 'فشل حذف الطلب' },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}
