import { getClientAuth } from './firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  code?: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function extractErrorCode(error: unknown): string | undefined {
  if (error && typeof error === 'object' && 'code' in error && typeof error.code === 'string') {
    return error.code;
  }
  const msg = error instanceof Error ? error.message : String(error);
  if (msg.includes('permission-denied') || msg.includes('PERMISSION_DENIED')) return 'permission-denied';
  if (msg.includes('unauthenticated') || msg.includes('UNAUTHENTICATED')) return 'unauthenticated';
  if (msg.includes('unavailable') || msg.includes('client is offline')) return 'unavailable';
  if (msg.includes('resource-exhausted') || msg.includes('Quota exceeded')) return 'resource-exhausted';
  if (msg.includes('deadline-exceeded') || msg.includes('timeout')) return 'deadline-exceeded';
  if (msg.includes('invalid-argument')) return 'invalid-argument';
  return undefined;
}

export function buildFirestoreErrorInfo(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): FirestoreErrorInfo {
  const currentUser = getClientAuth()?.currentUser;
  return {
    error: error instanceof Error ? error.message : String(error),
    code: extractErrorCode(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
}

export function logFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): FirestoreErrorInfo {
  const errInfo = buildFirestoreErrorInfo(error, operationType, path);
  console.error('Firestore Error:', errInfo, error);
  return errInfo;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo = logFirestoreError(error, operationType, path);
  throw new Error(JSON.stringify(errInfo));
}

export function getFriendlyFirestoreErrorMessage(
  error: unknown,
  context: 'submit' | 'admin' = 'submit',
): string {
  const code = extractErrorCode(error);
  const rawMessage = error instanceof Error ? error.message : String(error);

  if (code === 'permission-denied') {
    return context === 'admin'
      ? 'تم رفض الصلاحية من قاعدة البيانات (permission-denied). تأكد من تسجيل الدخول بحساب الإدارة المعتمد ونشر قواعد Firestore.'
      : 'تعذر قبول الطلب بسبب صلاحيات الحفظ أو قيود الحقول (permission-denied). يرجى مراجعة البيانات أو التواصل معنا مباشرة عبر واتساب.';
  }
  if (code === 'unauthenticated') {
    return 'انتهت جلسة الدخول أو لم يتم توثيق الحساب. يرجى تسجيل الدخول بحساب الإدارة للمتابعة.';
  }
  if (code === 'resource-exhausted') {
    return 'تم تجاوز الحد اليومي لقاعدة البيانات السحابية. يرجى التواصل معنا مباشرة عبر واتساب حالياً.';
  }
  if (code === 'deadline-exceeded' || rawMessage.includes('REQUEST_TIMEOUT')) {
    return 'انتهت مهلة الاتصال بقاعدة البيانات (15 ثانية). تحقق من اتصالك بالإنترنت أو تواصل معنا مباشرة عبر واتساب.';
  }
  if (code === 'unavailable') {
    return 'تعذر الوصول إلى الخادم السحابي حالياً (قد يكون الاتصال ضعيفاً أو محجوباً). يرجى المحاولة مجدداً أو التواصل مباشرة عبر واتساب.';
  }
  if (code === 'invalid-argument') {
    return 'بعض الحقول أو المرفقات تجاوزت الحد المسموح به في قاعدة البيانات. يرجى تقليل حجم الشعار أو مدة الصوت.';
  }

  return context === 'admin'
    ? 'تعذر الاتصال بقاعدة البيانات السحابية. تحقق من الإنترنت وحاول إعادة المحاولة.'
    : 'تعذر إرسال طلبك إلى قاعدة البيانات السحابية حالياً. يرجى المحاولة مجدداً أو التواصل معنا مباشرة عبر واتساب.';
}
