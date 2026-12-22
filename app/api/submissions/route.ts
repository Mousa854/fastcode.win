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

function ensureDataFile(): ProjectSubmission[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(SAMPLE_SUBMISSIONS, null, 2), 'utf-8');
      return SAMPLE_SUBMISSIONS;
    }
    const content = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return SAMPLE_SUBMISSIONS;
  } catch {
    return SAMPLE_SUBMISSIONS;
  }
}

function saveDataFile(submissions: ProjectSubmission[]): boolean {
  try {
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

// GET /api/submissions?page=1&limit=20&q=&type=
export async function GET(req: NextRequest) {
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

// POST /api/submissions
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.whatsappNumber) {
      return NextResponse.json(
        { error: 'الاسم ورقم الواتساب مطلوبان لإرسال الطلب.' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const currentSubmissions = ensureDataFile();
    const newSubmission: ProjectSubmission = {
      id: body.id || `sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: body.createdAt || new Date().toISOString(),
      name: String(body.name).trim(),
      whatsappNumber: String(body.whatsappNumber).trim(),
      countryCode: body.countryCode || '+963',
      phoneNumber: body.phoneNumber || '',
      projectType: body.projectType || 'عام',
      projectName: body.projectName || 'مشروع جديد',
      logoBase64: body.logoBase64,
      logoFileName: body.logoFileName,
      socialLinks: {
        facebook: body.socialLinks?.facebook || '',
        instagram: body.socialLinks?.instagram || '',
        telegram: body.socialLinks?.telegram || '',
      },
      requestType: body.requestType || 'موقع وتطبيق معاً',
      projectDescription: body.projectDescription || '',
      voiceAudioBase64: body.voiceAudioBase64,
      voiceDurationSeconds: body.voiceDurationSeconds,
      status: 'جديد',
    };

    const updated = [newSubmission, ...currentSubmissions];
    saveDataFile(updated);

    return NextResponse.json(
      {
        success: true,
        message: 'تم إرسال طلبك وتسجيله بنجاح!',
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

// DELETE /api/submissions?id=...
export async function DELETE(req: NextRequest) {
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
    saveDataFile(filtered);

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
