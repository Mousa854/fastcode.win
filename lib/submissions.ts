export type RequestType = 'موقع إنترنت' | 'تطبيق جوال' | 'موقع وتطبيق معاً';
export type SubmissionStatus = 'جديد' | 'قيد المتابعة' | 'مكتمل' | 'مؤرشف';

export interface ProjectSubmission {
  id: string;
  createdAt: string; // Normalized ISO string in client UI (stored as Firestore Timestamp via serverTimestamp())
  name: string;
  whatsappNumber: string;
  countryCode: string;
  phoneNumber: string;
  projectType: string;
  projectName: string;
  logoBase64?: string;
  logoUrl?: string;
  logoFileName?: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    telegram?: string;
  };
  requestType: RequestType;
  projectDescription: string;
  voiceAudioBase64?: string;
  voiceAudioUrl?: string;
  voiceDurationSeconds?: number;
  status?: SubmissionStatus;
}

/**
 * Shared payload boundaries synchronized verbatim with firebase-blueprint.json & firestore.rules.
 */
export const SUBMISSION_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 120,
  WHATSAPP_MIN: 6,
  WHATSAPP_MAX: 32,
  COUNTRY_CODE_MAX: 10,
  PHONE_MIN: 4,
  PHONE_MAX: 32,
  PROJECT_TYPE_MAX: 120,
  PROJECT_NAME_MAX: 160,
  LOGO_FILE_NAME_MAX: 200,
  LOGO_BASE64_MAX: 240_000,
  VOICE_BASE64_MAX: 580_000,
  URL_MAX: 1000,
  SOCIAL_LINK_MAX: 300,
  DESCRIPTION_MAX: 4000,
  VOICE_DURATION_MAX_SECONDS: 180,
  TOTAL_PAYLOAD_BYTES_MAX: 880_000,
} as const;

export const ALLOWED_REQUEST_TYPES: readonly RequestType[] = [
  'موقع إنترنت',
  'تطبيق جوال',
  'موقع وتطبيق معاً',
];

export const ALLOWED_STATUSES: readonly SubmissionStatus[] = [
  'جديد',
  'قيد المتابعة',
  'مكتمل',
  'مؤرشف',
];

/**
 * Normalizes Firestore Timestamp, serialized { seconds }, Date, or ISO string into a valid ISO string.
 */
export function normalizeCreatedAt(value: unknown): string {
  if (typeof value === 'string' && value.trim()) {
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? value : new Date(parsed).toISOString();
  }
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }
  if (value && typeof value === 'object') {
    if ('toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
      const date = (value as { toDate: () => Date }).toDate();
      if (!Number.isNaN(date.getTime())) return date.toISOString();
    }
    if ('seconds' in value && typeof (value as { seconds: number }).seconds === 'number') {
      return new Date((value as { seconds: number }).seconds * 1000).toISOString();
    }
  }
  return new Date(0).toISOString();
}

export function normalizeSubmissionDoc(id: string, raw: Record<string, unknown>): ProjectSubmission {
  const rawSocial =
    raw.socialLinks && typeof raw.socialLinks === 'object'
      ? (raw.socialLinks as Record<string, unknown>)
      : {};
  const rawRequestType = typeof raw.requestType === 'string' ? raw.requestType : '';
  const requestType: RequestType = (ALLOWED_REQUEST_TYPES as readonly string[]).includes(
    rawRequestType,
  )
    ? (rawRequestType as RequestType)
    : 'موقع وتطبيق معاً';

  const rawStatus = typeof raw.status === 'string' ? raw.status : 'جديد';
  const status: SubmissionStatus = (ALLOWED_STATUSES as readonly string[]).includes(rawStatus)
    ? (rawStatus as SubmissionStatus)
    : 'جديد';

  return {
    id,
    createdAt: normalizeCreatedAt(raw.createdAt),
    name: typeof raw.name === 'string' ? raw.name : '',
    whatsappNumber: typeof raw.whatsappNumber === 'string' ? raw.whatsappNumber : '',
    countryCode: typeof raw.countryCode === 'string' ? raw.countryCode : '+963',
    phoneNumber: typeof raw.phoneNumber === 'string' ? raw.phoneNumber : '',
    projectType: typeof raw.projectType === 'string' ? raw.projectType : 'عام',
    projectName: typeof raw.projectName === 'string' ? raw.projectName : 'مشروع مخصص',
    logoBase64: typeof raw.logoBase64 === 'string' ? raw.logoBase64 : '',
    logoUrl: typeof raw.logoUrl === 'string' ? raw.logoUrl : '',
    logoFileName: typeof raw.logoFileName === 'string' ? raw.logoFileName : '',
    socialLinks: {
      facebook: typeof rawSocial.facebook === 'string' ? rawSocial.facebook : '',
      instagram: typeof rawSocial.instagram === 'string' ? rawSocial.instagram : '',
      telegram: typeof rawSocial.telegram === 'string' ? rawSocial.telegram : '',
    },
    requestType,
    projectDescription: typeof raw.projectDescription === 'string' ? raw.projectDescription : '',
    voiceAudioBase64: typeof raw.voiceAudioBase64 === 'string' ? raw.voiceAudioBase64 : '',
    voiceAudioUrl: typeof raw.voiceAudioUrl === 'string' ? raw.voiceAudioUrl : '',
    voiceDurationSeconds:
      typeof raw.voiceDurationSeconds === 'number' && Number.isFinite(raw.voiceDurationSeconds)
        ? raw.voiceDurationSeconds
        : 0,
    status,
  };
}

/**
 * @deprecated Local dev sample data only — never merged in production admin dashboard.
 */
export const SAMPLE_SUBMISSIONS: ProjectSubmission[] = [
  {
    id: 'sub-101',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    name: 'المهندس طارق العلي',
    whatsappNumber: '+9630988776655',
    countryCode: '+963',
    phoneNumber: '0988776655',
    projectType: 'عيادة ومجمع طبي',
    projectName: 'مركز الشفاء التخصصي',
    socialLinks: {
      facebook: 'https://facebook.com/alshifa.center',
      instagram: 'https://instagram.com/alshifa.sy',
    },
    requestType: 'موقع وتطبيق معاً',
    projectDescription:
      'نحتاج منصة متكاملة لحجز المواعيد إلكترونياً مع عيادات الأطباء وإرسال تنبيهات واتساب تلقائية للمرضى مع لوحة تحكم سريعة لإدارة الكشوفات.',
    status: 'جديد',
  },
];
