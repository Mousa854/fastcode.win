import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  type Auth,
  type UserCredential,
} from 'firebase/auth';
import { getFirestore, doc, getDocFromServer, type Firestore } from 'firebase/firestore';
import firebaseConfig from '@/firebase-applet-config.json';

let appInstance: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;
let authInstance: Auth | null = null;
let googleProviderInstance: GoogleAuthProvider | null = null;
let connectionChecked = false;

export const ADMIN_EMAIL = (
  process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'ahmadhanbal2005@gmail.com'
).toLowerCase();

export const PENDING_ADMIN_REDIRECT_KEY = 'fc_pending_admin_redirect';

export type GoogleSignInOutcome =
  | { status: 'signed-in'; credential: UserCredential }
  | { status: 'redirecting' }
  | { status: 'popup-blocked-iframe'; openUrl: string }
  | { status: 'closed' };

export function isInEmbeddedFrame(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export const FIREBASE_AUTH_SETTINGS_URL = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`;

export function getGoogleSignInErrorMessage(err: unknown): string {
  const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return 'تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.';
  }
  if (code === 'auth/popup-blocked') {
    return 'قام المتصفح بحظر النافذة المنبثقة. يرجى السماح بالنوافذ المنبثقة أو فتح الموقع في تبويب مستقل ثم المحاولة مجدداً.';
  }
  if (code === 'auth/unauthorized-domain') {
    const currentHost = typeof window !== 'undefined' ? window.location.hostname : '';
    return currentHost
      ? `النطاق (${currentHost}) غير مضاف في Authorized domains ضمن إعدادات Firebase Authentication للمشروع (${firebaseConfig.projectId}).`
      : 'هذا النطاق غير مضاف في Authorized domains ضمن إعدادات Firebase Authentication. أضف النطاق الحالي في لوحة تحكم Firebase.';
  }
  if (code === 'auth/network-request-failed') {
    return 'تعذر الاتصال بخدمة Google. تحقق من اتصال الإنترنت وحاول مجدداً.';
  }
  return 'تعذر تسجيل الدخول عبر Google. تأكد من تفعيل موفر Google في Firebase Authentication.';
}

export async function signInWithGoogleWithFallback(
  auth: Auth,
  provider: GoogleAuthProvider,
  pendingRedirectKey?: string,
): Promise<GoogleSignInOutcome> {
  try {
    const credential = await signInWithPopup(auth, provider);
    return { status: 'signed-in', credential };
  } catch (err: unknown) {
    const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';

    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return { status: 'closed' };
    }

    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
      // Google blocks OAuth pages inside cross-origin iframes (X-Frame-Options: DENY),
      // so only auto-redirect in a standalone browser window.
      if (isInEmbeddedFrame()) {
        return {
          status: 'popup-blocked-iframe',
          openUrl: typeof window !== 'undefined' ? window.location.href : '/',
        };
      }
      if (pendingRedirectKey && typeof window !== 'undefined') {
        try {
          window.sessionStorage.setItem(pendingRedirectKey, '1');
        } catch {
          // ignore storage errors
        }
      }
      await signInWithRedirect(auth, provider);
      return { status: 'redirecting' };
    }

    throw err;
  }
}

export async function consumeGoogleRedirectResult(auth: Auth): Promise<UserCredential | null> {
  return getRedirectResult(auth);
}

export function getClientApp(): FirebaseApp {
  if (typeof window === 'undefined') {
    throw new Error('Firebase client SDK can only be initialized in the browser.');
  }
  if (!appInstance) {
    appInstance = getApps().length ? getApp() : initializeApp(firebaseConfig);
  }
  return appInstance;
}

export function getClientDb(): Firestore {
  if (!dbInstance) {
    // CRITICAL: Always pass firebaseConfig.firestoreDatabaseId (never default to '(default)')
    dbInstance = getFirestore(getClientApp(), firebaseConfig.firestoreDatabaseId);
    if (!connectionChecked) {
      connectionChecked = true;
      void testConnection();
    }
  }
  return dbInstance;
}

export function getClientAuth(): Auth | null {
  if (typeof window === 'undefined') return null;
  if (!authInstance) {
    authInstance = getAuth(getClientApp());
  }
  return authInstance;
}

export function getGoogleProvider(): GoogleAuthProvider | null {
  if (typeof window === 'undefined') return null;
  if (!googleProviderInstance) {
    googleProviderInstance = new GoogleAuthProvider();
    googleProviderInstance.setCustomParameters({ prompt: 'select_account' });
  }
  return googleProviderInstance;
}

export async function testConnection() {
  if (typeof window === 'undefined') return;
  try {
    await getDocFromServer(doc(getClientDb(), 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration (Firestore client offline).');
    }
  }
}
