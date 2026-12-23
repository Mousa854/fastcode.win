'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Lock,
  X,
  FileSpreadsheet,
  FileText,
  CloudUpload,
  RefreshCw,
  Search,
  MessageCircle,
  Volume2,
  Trash2,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  LogOut,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';
import {
  ProjectSubmission,
  SubmissionStatus,
  ALLOWED_STATUSES,
  normalizeSubmissionDoc,
} from '@/lib/submissions';
import { exportOrderToPdf, exportAllToExcel, saveToGoogleDrive } from '@/lib/exportUtils';
import {
  ADMIN_EMAIL,
  FIREBASE_AUTH_SETTINGS_URL,
  PENDING_ADMIN_REDIRECT_KEY,
  consumeGoogleRedirectResult,
  getClientAuth,
  getClientDb,
  getGoogleProvider,
  getGoogleSignInErrorMessage,
  signInWithGoogleWithFallback,
} from '@/lib/firebase';
import {
  OperationType,
  getFriendlyFirestoreErrorMessage,
  logFirestoreError,
} from '@/lib/firestoreErrors';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  collection,
  doc,
  deleteDoc,
  getDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  getDocs,
  updateDoc,
} from 'firebase/firestore';

interface SecretAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PAGE_LIMIT = 20;

type TypeFilter = 'all' | 'موقع إنترنت' | 'تطبيق جوال' | 'موقع وتطبيق معاً';

interface SubmissionCounts {
  all: number;
  website: number;
  mobile: number;
  both: number;
}

const SAFE_IMAGE_DATA_URL_RE = /^data:image\/(png|jpe?g|webp|gif|svg\+xml);base64,/i;
const SAFE_AUDIO_DATA_URL_RE = /^data:audio\/[a-z0-9.+-]+(?:;codecs=[^;]+)?;base64,/i;
const SAFE_HTTPS_URL_RE = /^https:\/\/.+/i;

function getSafeImageSource(sub: ProjectSubmission): string | null {
  const url = (sub.logoUrl || '').trim();
  if (SAFE_HTTPS_URL_RE.test(url)) return url;
  const dataUrl = (sub.logoBase64 || '').trim();
  if (SAFE_IMAGE_DATA_URL_RE.test(dataUrl)) return dataUrl;
  return null;
}

function getSafeAudioSource(sub: ProjectSubmission): string | null {
  const url = (sub.voiceAudioUrl || '').trim();
  if (SAFE_HTTPS_URL_RE.test(url)) return url;
  const dataUrl = (sub.voiceAudioBase64 || '').trim();
  if (SAFE_AUDIO_DATA_URL_RE.test(dataUrl)) return dataUrl;
  return null;
}

function computeCounts(rows: ProjectSubmission[]): SubmissionCounts {
  return {
    all: rows.length,
    website: rows.filter((s) => s.requestType === 'موقع إنترنت').length,
    mobile: rows.filter((s) => s.requestType === 'تطبيق جوال').length,
    both: rows.filter((s) => s.requestType === 'موقع وتطبيق معاً').length,
  };
}

function filterSubmissions(
  rows: ProjectSubmission[],
  search: string,
  type: TypeFilter,
): ProjectSubmission[] {
  const qLower = search.toLowerCase().trim();
  return rows.filter((sub) => {
    const matchesType = !type || type === 'all' || sub.requestType === type;
    if (!matchesType) return false;
    if (!qLower) return true;
    return (
      sub.name?.toLowerCase().includes(qLower) ||
      sub.whatsappNumber?.toLowerCase().includes(qLower) ||
      (sub.projectName || '').toLowerCase().includes(qLower) ||
      (sub.projectType || '').toLowerCase().includes(qLower)
    );
  });
}

function formatArabicDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime()) || parsed.getTime() === 0) return '-';
  return parsed.toLocaleDateString('ar-SY');
}

function AdminLazyLogo({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className="relative flex size-full items-center justify-center">
      {!loaded && (
        <span
          aria-hidden="true"
          className="skeleton-shimmer-dark pointer-events-none absolute inset-0 rounded-lg"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  );
}

export default function SecretAdminModal({ isOpen, onClose }: SecretAdminModalProps) {
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isAdminVerified, setIsAdminVerified] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');
  const [openInNewTabUrl, setOpenInNewTabUrl] = useState<string | null>(null);
  const [unauthorizedDomainHost, setUnauthorizedDomainHost] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const [submissions, setSubmissions] = useState<ProjectSubmission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLiveConnected, setIsLiveConnected] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [counts, setCounts] = useState<SubmissionCounts | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportTarget, setExportTarget] = useState<'excel' | 'drive' | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<ProjectSubmission | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);
  const [actionToast, setActionToast] = useState<{ msg: string; kind: 'success' | 'error' } | null>(
    null,
  );
  const allRowsRef = useRef<ProjectSubmission[]>([]);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pageRef = useRef(page);
  const searchQueryRef = useRef(searchQuery);
  const typeFilterRef = useRef(typeFilter);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  useEffect(() => {
    searchQueryRef.current = searchQuery;
  }, [searchQuery]);

  useEffect(() => {
    typeFilterRef.current = typeFilter;
  }, [typeFilter]);

  const applyFilteredView = useCallback(
    (rows: ProjectSubmission[], nextPage: number, nextQ: string, nextType: TypeFilter) => {
      const sorted = [...rows].sort((a, b) => {
        const aTime = new Date(a.createdAt).getTime() || 0;
        const bTime = new Date(b.createdAt).getTime() || 0;
        return bTime - aTime;
      });
      allRowsRef.current = sorted;

      const filtered = filterSubmissions(sorted, nextQ, nextType);
      const totalPagesCount = Math.max(1, Math.ceil(filtered.length / PAGE_LIMIT));
      const safePage = Math.min(Math.max(1, nextPage), totalPagesCount);
      const start = (safePage - 1) * PAGE_LIMIT;
      const paged = filtered.slice(start, start + PAGE_LIMIT);

      setSubmissions(paged);
      setTotal(filtered.length);
      setHasMore(safePage * PAGE_LIMIT < filtered.length);
      setCounts(computeCounts(sorted));
      setPage(safePage);
      setLoadError(null);
      return filtered;
    },
    [],
  );

  // Firebase Auth Readiness Gate (Single Source of Truth for Admin Access)
  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    const auth = getClientAuth();
    if (!auth) {
      queueMicrotask(() => {
        if (!cancelled) {
          setAuthReady(true);
          setAuthUser(null);
          setIsAdminVerified(false);
        }
      });
      return () => {
        cancelled = true;
      };
    }

    consumeGoogleRedirectResult(auth).catch((err: unknown) => {
      if (!cancelled) {
        const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
        if (code === 'auth/unauthorized-domain' && typeof window !== 'undefined') {
          setUnauthorizedDomainHost(window.location.hostname);
        }
        setAuthError(getGoogleSignInErrorMessage(err));
      }
    });

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (cancelled) return;
      setAuthUser(user);
      setAuthError('');
      setOpenInNewTabUrl(null);
      setUnauthorizedDomainHost(null);

      if (!user) {
        setIsAdminVerified(false);
        setIsLiveConnected(false);
        setAuthReady(true);
        return;
      }

      if (user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL) {
        setIsAdminVerified(true);
        setAuthReady(true);
        return;
      }

      setIsCheckingAdmin(true);
      try {
        const adminSnap = await getDoc(doc(getClientDb(), 'admins', user.uid));
        if (!cancelled) {
          const allowed = adminSnap.exists();
          setIsAdminVerified(allowed);
          if (!allowed) {
            setAuthError(
              `الحساب (${user.email || user.uid}) غير مصرح له بالدخول إلى لوحة الإدارة. يرجى تسجيل الدخول بحساب الإدارة المعتمد (${ADMIN_EMAIL}).`,
            );
          }
        }
      } catch (err) {
        logFirestoreError(err, OperationType.GET, `admins/${user.uid}`);
        if (!cancelled) {
          setIsAdminVerified(false);
          setAuthError(
            `الحساب (${user.email || user.uid}) غير مصرح له بالدخول إلى لوحة الإدارة.`,
          );
        }
      } finally {
        if (!cancelled) {
          setIsCheckingAdmin(false);
          setAuthReady(true);
        }
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [isOpen]);

  // Manual one-time refresh from Cloud Firestore ONLY
  const fetchSubmissions = useCallback(
    async (
      nextPage = pageRef.current,
      nextQ = searchQueryRef.current,
      nextType = typeFilterRef.current,
    ): Promise<ProjectSubmission[] | null> => {
      if (!authReady || !isAdminVerified) return null;

      setIsLoading(true);
      setLoadError(null);
      try {
        const snap = await getDocs(
          query(collection(getClientDb(), 'submissions'), orderBy('createdAt', 'desc'), limit(100)),
        );
        const firestoreRows: ProjectSubmission[] = [];
        snap.forEach((docSnap) => {
          firestoreRows.push(
            normalizeSubmissionDoc(docSnap.id, docSnap.data() as Record<string, unknown>),
          );
        });

        return applyFilteredView(firestoreRows, nextPage, nextQ, nextType);
      } catch (err) {
        logFirestoreError(err, OperationType.LIST, 'submissions');
        setIsLiveConnected(false);
        setLoadError(getFriendlyFirestoreErrorMessage(err, 'admin'));
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [authReady, isAdminVerified, applyFilteredView],
  );

  // Real-time Firestore listener (Single Source of Truth across localhost & production)
  useEffect(() => {
    if (!isOpen || !authReady || !isAdminVerified) {
      return;
    }

    let cancelled = false;
    let receivedSnapshot = false;
    queueMicrotask(() => {
      if (!cancelled && !receivedSnapshot) {
        setIsLoading(true);
        setLoadError(null);
      }
    });

    let unsubscribe: (() => void) | null = null;
    try {
      const submissionsQuery = query(
        collection(getClientDb(), 'submissions'),
        orderBy('createdAt', 'desc'),
        limit(100),
      );

      unsubscribe = onSnapshot(
        submissionsQuery,
        (snapshot) => {
          receivedSnapshot = true;
          setIsLiveConnected(true);
          setIsLoading(false);
          const liveDocs: ProjectSubmission[] = [];
          snapshot.forEach((docSnap) => {
            liveDocs.push(
              normalizeSubmissionDoc(docSnap.id, docSnap.data() as Record<string, unknown>),
            );
          });

          applyFilteredView(
            liveDocs,
            pageRef.current,
            searchQueryRef.current,
            typeFilterRef.current,
          );
        },
        (err) => {
          receivedSnapshot = true;
          logFirestoreError(err, OperationType.LIST, 'submissions');
          setIsLiveConnected(false);
          setIsLoading(false);
          setLoadError(getFriendlyFirestoreErrorMessage(err, 'admin'));
        },
      );
    } catch (err) {
      receivedSnapshot = true;
      logFirestoreError(err, OperationType.LIST, 'submissions');
      queueMicrotask(() => {
        if (!cancelled) {
          setIsLiveConnected(false);
          setIsLoading(false);
          setLoadError(getFriendlyFirestoreErrorMessage(err, 'admin'));
        }
      });
    }

    return () => {
      cancelled = true;
      if (unsubscribe) unsubscribe();
    };
  }, [isOpen, authReady, isAdminVerified, applyFilteredView]);

  const triggerToast = (msg: string, kind: 'success' | 'error' = 'success') => {
    setActionToast({ msg, kind });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setActionToast(null), 4000);
  };

  const triggerSuccessToast = (msg: string) => triggerToast(msg, 'success');

  const handleCopyDomain = async () => {
    if (!unauthorizedDomainHost) return;
    try {
      await navigator.clipboard.writeText(unauthorizedDomainHost);
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setOpenInNewTabUrl(null);
    setUnauthorizedDomainHost(null);
    setCopiedDomain(false);
    const auth = getClientAuth();
    const provider = getGoogleProvider();
    if (!auth || !provider) {
      setAuthError('تعذر تهيئة خدمة المصادقة السحابية في المتصفح.');
      return;
    }

    setIsSigningIn(true);
    let redirecting = false;
    try {
      const outcome = await signInWithGoogleWithFallback(
        auth,
        provider,
        PENDING_ADMIN_REDIRECT_KEY,
      );
      if (outcome.status === 'redirecting') {
        redirecting = true;
        return;
      }
      if (outcome.status === 'closed') {
        setAuthError('تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.');
      } else if (outcome.status === 'popup-blocked-iframe') {
        setOpenInNewTabUrl(outcome.openUrl);
        setAuthError(
          'قام المتصفح بحظر النافذة المنبثقة داخل إطار المعاينة. يرجى السماح بالنوافذ المنبثقة أو فتح الموقع في نافذة مستقلة لإتمام تسجيل الدخول.',
        );
      }
    } catch (err: unknown) {
      console.error('Google Sign-In error:', err);
      const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
      if (code === 'auth/unauthorized-domain' && typeof window !== 'undefined') {
        setUnauthorizedDomainHost(window.location.hostname);
      }
      setAuthError(getGoogleSignInErrorMessage(err));
    } finally {
      if (!redirecting) {
        setIsSigningIn(false);
      }
    }
  };

  const handleLogout = async () => {
    const auth = getClientAuth();
    try {
      if (auth) await signOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
    }
    allRowsRef.current = [];
    setSubmissions([]);
    setIsAdminVerified(false);
    setIsLiveConnected(false);
    setLoadError(null);
    setAuthError('');
  };

  const handleStatusChange = async (sub: ProjectSubmission, nextStatus: SubmissionStatus) => {
    if (updatingStatusId) return;
    setUpdatingStatusId(sub.id);
    try {
      const updatedPayload = {
        id: sub.id,
        name: sub.name,
        whatsappNumber: sub.whatsappNumber,
        countryCode: sub.countryCode,
        phoneNumber: sub.phoneNumber,
        projectType: sub.projectType,
        projectName: sub.projectName,
        logoBase64: sub.logoBase64 || '',
        logoUrl: sub.logoUrl || '',
        logoFileName: sub.logoFileName || '',
        socialLinks: {
          facebook: sub.socialLinks?.facebook || '',
          instagram: sub.socialLinks?.instagram || '',
          telegram: sub.socialLinks?.telegram || '',
        },
        requestType: sub.requestType,
        projectDescription: sub.projectDescription || '',
        voiceAudioBase64: sub.voiceAudioBase64 || '',
        voiceAudioUrl: sub.voiceAudioUrl || '',
        voiceDurationSeconds: sub.voiceDurationSeconds || 0,
        status: nextStatus,
      };
      await updateDoc(doc(getClientDb(), 'submissions', sub.id), updatedPayload);
      triggerSuccessToast(`تم تحديث حالة طلب (${sub.name}) إلى: ${nextStatus}`);
    } catch (err) {
      logFirestoreError(err, OperationType.UPDATE, `submissions/${sub.id}`);
      triggerToast(getFriendlyFirestoreErrorMessage(err, 'admin'), 'error');
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الطلب نهائياً من قاعدة البيانات السحابية؟')) return;

    try {
      await deleteDoc(doc(getClientDb(), 'submissions', id));
      const remaining = allRowsRef.current.filter((s) => s.id !== id);
      applyFilteredView(remaining, pageRef.current, searchQueryRef.current, typeFilterRef.current);
      if (selectedSubmission?.id === id) setSelectedSubmission(null);
      triggerSuccessToast('تم حذف الطلب بنجاح من Firestore.');
    } catch (err) {
      logFirestoreError(err, OperationType.DELETE, `submissions/${id}`);
      triggerToast(getFriendlyFirestoreErrorMessage(err, 'admin'), 'error');
    }
  };

  const fetchAllSubmissionsForExport = async (): Promise<ProjectSubmission[]> => {
    try {
      const snap = await getDocs(
        query(collection(getClientDb(), 'submissions'), orderBy('createdAt', 'desc'), limit(500)),
      );
      const allRows: ProjectSubmission[] = [];
      snap.forEach((docSnap) => {
        allRows.push(
          normalizeSubmissionDoc(docSnap.id, docSnap.data() as Record<string, unknown>),
        );
      });
      return allRows;
    } catch (err) {
      logFirestoreError(err, OperationType.LIST, 'submissions');
      throw err;
    }
  };

  const handleExportExcel = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportTarget('excel');
    try {
      const allSubmissions = await fetchAllSubmissionsForExport();
      exportAllToExcel(allSubmissions);
      triggerSuccessToast(`تم تصدير ${allSubmissions.length} طلباً إلى ملف Excel بنجاح!`);
    } catch (err) {
      triggerToast(getFriendlyFirestoreErrorMessage(err, 'admin'), 'error');
    } finally {
      setIsExporting(false);
      setExportTarget(null);
    }
  };

  const handleSaveToDrive = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportTarget('drive');
    try {
      const allSubmissions = await fetchAllSubmissionsForExport();
      await saveToGoogleDrive('excel', undefined, allSubmissions);
      triggerSuccessToast('تم فتح Google Drive وجاهزية الملف للتخزين السحابي.');
    } catch (err) {
      triggerToast(getFriendlyFirestoreErrorMessage(err, 'admin'), 'error');
    } finally {
      setIsExporting(false);
      setExportTarget(null);
    }
  };

  const getWhatsAppLink = (number: string) => {
    const cleaned = number.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleaned}`;
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT));
  const showLiveConnected = isOpen && isAdminVerified && isLiveConnected && !loadError;

  const statusBadge = !isAdminVerified
    ? { dot: 'bg-zinc-500', border: 'border-white/15 bg-white/5 text-zinc-300', label: 'غير مسجل' }
    : loadError
    ? { dot: 'bg-rose-400', border: 'border-rose-500/30 bg-rose-500/15 text-rose-300', label: 'خطأ في الاتصال' }
    : showLiveConnected
    ? { dot: 'bg-emerald-400 animate-pulse', border: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300', label: 'مزامنة سحابية فورية' }
    : { dot: 'bg-amber-400 animate-pulse', border: 'border-amber-500/30 bg-amber-500/15 text-amber-200', label: 'جارٍ الاتصال...' };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl rounded-3xl border border-purple-500/30 bg-[#0B0B11] text-white shadow-2xl shadow-purple-950/50 overflow-hidden my-auto">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl border border-purple-500/40 bg-purple-500/20 text-purple-300">
              <Lock className="size-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-kufi text-base font-bold text-white">
                  لوحة التحكم السرية · Fast-Code
                </h3>
                <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300 border border-cyan-400/30">
                  Firestore Live
                </span>
                <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${statusBadge.border}`}>
                  <span className={`size-1.5 rounded-full ${statusBadge.dot}`} />
                  <span>{statusBadge.label}</span>
                </span>
              </div>
              <p className="text-xs text-white/70">
                إدارة طلبات مشاريع العملاء من قاعدة البيانات السحابية الموحدة
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {authUser && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
                title="تسجيل الخروج"
              >
                <LogOut className="size-3.5" />
                <span className="hidden sm:inline">خروج</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="rounded-xl p-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              title="إغلاق"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Action toast */}
        {actionToast && (
          <div
            className={`${
              actionToast.kind === 'error' ? 'bg-rose-600/95' : 'bg-emerald-600/90'
            } text-white px-4 py-2.5 text-xs font-bold text-center flex items-center justify-center gap-2 animate-in fade-in slide-in-from-top-2`}
          >
            {actionToast.kind === 'error' ? (
              <ShieldAlert className="size-4" />
            ) : (
              <CheckCircle2 className="size-4" />
            )}
            <span>{actionToast.msg}</span>
          </div>
        )}

        {/* Content Section */}
        {!authReady || isCheckingAdmin ? (
          <div className="py-16 px-6 flex flex-col items-center justify-center text-center gap-3">
            <Loader2 className="size-8 animate-spin text-cyan-400" />
            <p className="text-xs text-zinc-300">جارٍ التحقق من جلسة الإدارة...</p>
          </div>
        ) : !isAdminVerified ? (
          /* ========================================================
             SCREEN 1: FIREBASE GOOGLE ADMIN AUTHENTICATION
             ======================================================== */
          <div className="py-14 px-6 flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-6">
            <div className="size-16 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shadow-xl shadow-purple-950/40">
              <Lock className="size-8" />
            </div>

            <div className="space-y-2">
              <h4 className="font-kufi text-xl font-bold text-white">
                تسجيل دخول الإدارة عبر Google
              </h4>
              <p className="text-xs text-white/75 leading-relaxed">
                لأسباب أمنية، تتطلب قراءة وحذف الطلبات التحقق الفعلي من حساب الإدارة عبر Firebase Authentication.
              </p>
            </div>

            {authUser && (
              <div className="w-full rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                أنت مسجل حالياً بالحساب:{' '}
                <strong dir="ltr" className="font-mono text-white">
                  {authUser.email}
                </strong>
              </div>
            )}

            {authError && (
              <div className="w-full space-y-2.5">
                <div className="w-full flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200 text-right">
                  <ShieldAlert className="size-4 shrink-0 text-rose-400 mt-0.5" />
                  <span className="leading-relaxed">{authError}</span>
                </div>
                {unauthorizedDomainHost && (
                  <div className="w-full rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 space-y-2.5 text-right">
                    <div className="flex items-center justify-between gap-2 rounded-lg bg-black/40 border border-white/10 px-3 py-2">
                      <code dir="ltr" className="text-[11px] font-mono text-amber-200 truncate">
                        {unauthorizedDomainHost}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopyDomain}
                        className="shrink-0 inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold text-white hover:bg-white/20 transition-colors cursor-pointer"
                      >
                        {copiedDomain ? (
                          <>
                            <Check className="size-3 text-emerald-400" />
                            <span>تم النسخ</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3" />
                            <span>نسخ</span>
                          </>
                        )}
                      </button>
                    </div>
                    <a
                      href={FIREBASE_AUTH_SETTINGS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/20 py-2 px-3 text-xs font-bold text-amber-100 hover:bg-amber-500/30 transition-colors"
                    >
                      <ExternalLink className="size-3.5" />
                      <span>فتح إعدادات Authorized domains في Firebase</span>
                    </a>
                  </div>
                )}
                {openInNewTabUrl && (
                  <a
                    href={openInNewTabUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 py-2.5 px-4 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                  >
                    <ExternalLink className="size-3.5" />
                    <span>فتح الموقع في نافذة مستقلة</span>
                  </a>
                )}
              </div>
            )}

            <div className="w-full space-y-3">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isSigningIn}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-l from-purple-600 via-fuchsia-600 to-cyan-500 py-3.5 px-4 text-sm font-bold text-white shadow-lg shadow-purple-900/40 hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
              >
                {isSigningIn ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>جارٍ فتح نافذة Google...</span>
                  </>
                ) : (
                  <span>
                    {authUser ? 'تبديل الحساب عبر Google' : 'تسجيل الدخول بحساب Google'}
                  </span>
                )}
              </button>

              {authUser && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-zinc-300 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  تسجيل الخروج من الحساب الحالي
                </button>
              )}
            </div>
          </div>
        ) : (
          /* ========================================================
             SCREEN 2: AUTHENTICATED ADMIN DASHBOARD
             ======================================================== */
          <div className="p-4 sm:p-6 space-y-6 max-h-[82vh] overflow-y-auto">
            {loadError && (
              <div
                role="alert"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-xs text-rose-200"
              >
                <div className="flex items-center gap-2">
                  <ShieldAlert className="size-4 shrink-0 text-rose-400" />
                  <span>{loadError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => fetchSubmissions(page, searchQuery, typeFilter)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <RefreshCw className="size-3.5" />
                  <span>إعادة الاتصال</span>
                </button>
              </div>
            )}

            {/* Action Bar (Search + Exports) */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 size-4 text-zinc-400 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      const nextQ = e.target.value;
                      setSearchQuery(nextQ);
                      applyFilteredView(allRowsRef.current, 1, nextQ, typeFilter);
                    }}
                    placeholder="بحث باسم العميل، الرقم، نوع المشروع..."
                    className="w-full rounded-xl border border-white/10 bg-black/40 pr-10 pl-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none"
                  />
                </div>

                <select
                  aria-label="تصفية الطلبات حسب نوع الطلب"
                  value={typeFilter}
                  onChange={(e) => {
                    const nextType = e.target.value as TypeFilter;
                    setTypeFilter(nextType);
                    applyFilteredView(allRowsRef.current, 1, searchQuery, nextType);
                  }}
                  className="rounded-xl border border-white/10 bg-[#12121A] px-3.5 py-2.5 text-xs text-white focus:outline-none cursor-pointer"
                >
                  <option value="all">جميع أنواع الطلبات ({counts?.all ?? total})</option>
                  <option value="موقع إنترنت">مواقع إنترنت ({counts?.website ?? 0})</option>
                  <option value="تطبيق جوال">تطبيقات جوال ({counts?.mobile ?? 0})</option>
                  <option value="موقع وتطبيق معاً">موقع وتطبيق معاً ({counts?.both ?? 0})</option>
                </select>

                <button
                  onClick={() => fetchSubmissions(page, searchQuery, typeFilter)}
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="تحديث البيانات من Firestore"
                >
                  <RefreshCw className={`size-3.5 ${isLoading ? 'animate-spin text-cyan-400' : ''}`} />
                  <span className="hidden sm:inline">تحديث</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={handleExportExcel}
                  disabled={isExporting}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 px-3.5 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-950/40 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FileSpreadsheet className="size-4" />
                  <span>
                    {isExporting && exportTarget === 'excel' ? 'جارٍ التجهيز...' : 'تصدير Excel'}
                  </span>
                </button>

                <button
                  onClick={handleSaveToDrive}
                  disabled={isExporting}
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-600/20 hover:bg-blue-600/30 px-3.5 py-2.5 text-xs font-bold text-blue-200 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  title="رفع وتخزين الملفات في Google Drive"
                >
                  <CloudUpload className="size-4 text-blue-400" />
                  <span>
                    {isExporting && exportTarget === 'drive' ? 'جارٍ التجهيز...' : 'حفظ في الدرايف'}
                  </span>
                </button>
              </div>
            </div>

            {/* Submissions Table */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] shadow-xl">
              <div className="overflow-x-auto">
                <table aria-busy={isLoading} className="w-full text-right text-xs">
                  <thead className="border-b border-white/10 bg-white/[0.03] text-zinc-400 font-semibold">
                    <tr>
                      <th className="py-3.5 px-4"># / التاريخ</th>
                      <th className="py-3.5 px-4">العميل والمشروع</th>
                      <th className="py-3.5 px-4">رقم الواتساب (مباشر)</th>
                      <th className="py-3.5 px-4">نوع الطلب / الحالة</th>
                      <th className="py-3.5 px-4">اللوجو</th>
                      <th className="py-3.5 px-4">التسجيل الصوتي</th>
                      <th className="py-3.5 px-4">الوصف</th>
                      <th className="py-3.5 px-4 text-center">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {isLoading ? (
                      Array.from({ length: 6 }).map((_, rowIdx) => (
                        <tr key={`skeleton-${rowIdx}`} aria-hidden="true">
                          <td className="py-3 px-4">
                            <div className="skeleton-shimmer mb-1.5 h-3 w-8 rounded opacity-20" />
                            <div className="skeleton-shimmer h-2.5 w-16 rounded opacity-15" />
                          </td>
                          <td className="py-3 px-4">
                            <div className="skeleton-shimmer mb-1.5 h-3.5 w-28 rounded opacity-20" />
                            <div className="skeleton-shimmer h-2.5 w-36 rounded opacity-15" />
                          </td>
                          <td className="py-3 px-4">
                            <div className="skeleton-shimmer h-7 w-28 rounded-lg opacity-20" />
                          </td>
                          <td className="py-3 px-4">
                            <div className="skeleton-shimmer h-5 w-20 rounded-full opacity-20" />
                          </td>
                          <td className="py-3 px-4">
                            <div className="skeleton-shimmer size-9 rounded-lg opacity-20" />
                          </td>
                          <td className="py-3 px-4">
                            <div className="skeleton-shimmer h-7 w-28 rounded-lg opacity-20" />
                          </td>
                          <td className="py-3 px-4">
                            <div className="skeleton-shimmer h-3 w-32 rounded opacity-20" />
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-center gap-2">
                              <div className="skeleton-shimmer h-6 w-12 rounded-lg opacity-20" />
                              <div className="skeleton-shimmer size-6 rounded-lg opacity-15" />
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : loadError ? (
                      <tr>
                        <td colSpan={8} className="py-10 text-center">
                          <div className="flex flex-col items-center justify-center gap-3 text-rose-300">
                            <span>{loadError}</span>
                            <button
                              type="button"
                              onClick={() => fetchSubmissions(page, searchQuery, typeFilter)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                            >
                              <RefreshCw className="size-3.5" />
                              <span>إعادة المحاولة</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : submissions.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-zinc-400">
                          لا توجد طلبات مطابقة للبحث في قاعدة البيانات السحابية حالياً.
                        </td>
                      </tr>
                    ) : (
                      submissions.map((sub, idx) => {
                        const logoSrc = getSafeImageSource(sub);
                        const audioSrc = getSafeAudioSource(sub);
                        return (
                          <tr
                            key={sub.id}
                            className="hover:bg-white/[0.025] transition-colors group/row"
                          >
                            <td className="py-3 px-4 font-mono text-[11px] text-zinc-300">
                              <div>#{(page - 1) * PAGE_LIMIT + idx + 1}</div>
                              <div className="text-[10px] text-zinc-500">
                                {formatArabicDate(sub.createdAt)}
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <div className="font-bold text-white text-xs sm:text-sm">
                                {sub.name}
                              </div>
                              <div className="text-[11px] text-purple-300 font-medium">
                                {sub.projectName || 'بدون اسم محدد'}
                                <span className="text-zinc-500"> ({sub.projectType})</span>
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <a
                                href={getWhatsAppLink(sub.whatsappNumber)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400 transition-all font-mono"
                                title="اضغط للتحدث مع العميل فوراً عبر واتساب"
                              >
                                <MessageCircle className="size-3.5 text-emerald-400 shrink-0" />
                                <span dir="ltr">{sub.whatsappNumber}</span>
                                <ExternalLink className="size-2.5 opacity-60" />
                              </a>
                            </td>

                            <td className="py-3 px-4 space-y-1.5">
                              <div>
                                <span className="inline-block rounded-full bg-purple-500/15 border border-purple-400/30 px-2.5 py-0.5 text-[10px] font-bold text-purple-300">
                                  {sub.requestType}
                                </span>
                              </div>
                              <div>
                                <select
                                  aria-label={`تغيير حالة طلب ${sub.name || 'العميل'}`}
                                  value={sub.status || 'جديد'}
                                  disabled={updatingStatusId === sub.id}
                                  onChange={(e) =>
                                    handleStatusChange(sub, e.target.value as SubmissionStatus)
                                  }
                                  className="rounded-lg border border-white/10 bg-[#12121A] px-2 py-0.5 text-[10px] text-zinc-200 focus:border-cyan-400 focus:outline-none cursor-pointer"
                                >
                                  {ALLOWED_STATUSES.map((st) => (
                                    <option key={st} value={st}>
                                      {st}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              {logoSrc ? (
                                <button
                                  onClick={() => setPreviewImage(logoSrc)}
                                  className="group/img relative flex size-9 items-center justify-center rounded-lg border border-white/20 bg-black/40 overflow-hidden cursor-pointer hover:border-cyan-400"
                                  title="عرض اللوجو"
                                >
                                  <AdminLazyLogo
                                    src={logoSrc}
                                    alt="شعار"
                                    className="size-full object-contain p-0.5"
                                  />
                                </button>
                              ) : (
                                <span className="text-[11px] text-zinc-500">لا يوجد</span>
                              )}
                            </td>

                            <td className="py-3 px-4">
                              {audioSrc ? (
                                <div className="flex items-center gap-1.5">
                                  <audio
                                    src={audioSrc}
                                    controls
                                    className="h-7 w-32 filter invert hue-rotate-180 brightness-150"
                                  />
                                </div>
                              ) : (
                                <span className="text-[11px] text-zinc-500">لا يوجد صوت</span>
                              )}
                            </td>

                            <td className="py-3 px-4 max-w-[180px]">
                              <p
                                className="truncate text-[11px] text-zinc-300 cursor-pointer hover:text-white"
                                onClick={() => setSelectedSubmission(sub)}
                                title={sub.projectDescription || 'لا يوجد وصف'}
                              >
                                {sub.projectDescription || 'لا يوجد وصف'}
                              </p>
                            </td>

                            <td className="py-3 px-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={async () => {
                                    await exportOrderToPdf(sub);
                                    triggerSuccessToast(`تم إنشاء وتنزيل ملف PDF لطلب (${sub.name}).`);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-lg border border-purple-400/30 bg-purple-500/10 hover:bg-purple-500/20 px-2.5 py-1 text-[11px] font-bold text-purple-300 transition-colors cursor-pointer"
                                  title="تنزيل ملف PDF لهذا الطلب"
                                >
                                  <FileText className="size-3" />
                                  <span>PDF</span>
                                </button>

                                <button
                                  onClick={() => handleDelete(sub.id)}
                                  className="rounded-lg p-1 text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                                  title="حذف الطلب"
                                >
                                  <Trash2 className="size-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1 text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    applyFilteredView(allRowsRef.current, page - 1, searchQuery, typeFilter)
                  }
                  disabled={page <= 1 || isLoading}
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  السابق
                </button>
                <span className="px-2 font-medium text-white/90">
                  صفحة {page} من {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    applyFilteredView(allRowsRef.current, page + 1, searchQuery, typeFilter)
                  }
                  disabled={!hasMore || isLoading}
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  التالي
                </button>
              </div>
              <div className="text-zinc-400 font-medium">إجمالي {total} طلب</div>
            </div>
          </div>
        )}
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4">
          <div className="relative max-w-lg rounded-2xl border border-white/20 bg-[#12121A] p-4 text-center space-y-3">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute left-3 top-3 rounded-lg p-1 text-white hover:bg-white/10"
            >
              <X className="size-5" />
            </button>
            <h4 className="font-kufi text-sm font-bold text-white pt-2">معاينة صورة اللوجو</h4>
            <div className="relative max-h-[70vh] min-h-[160px] min-w-[200px] overflow-hidden flex items-center justify-center rounded-xl bg-black/60 p-4">
              <AdminLazyLogo
                src={previewImage}
                alt="شعار مكبر"
                className="max-h-96 object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Full Description & Details Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4">
          <div className="relative w-full max-w-xl rounded-2xl border border-purple-500/30 bg-[#12121A] p-6 text-right space-y-4">
            <button
              onClick={() => setSelectedSubmission(null)}
              className="absolute left-4 top-4 rounded-lg p-1 text-white hover:bg-white/10"
            >
              <X className="size-5" />
            </button>
            <h4 className="font-kufi text-base font-bold text-white">
              تفاصيل طلب: {selectedSubmission.name}
            </h4>

            <div className="space-y-3 text-xs text-zinc-300">
              <p>
                <strong className="text-white">المشروع:</strong> {selectedSubmission.projectName} ({selectedSubmission.projectType})
              </p>
              <p>
                <strong className="text-white">الواتساب:</strong>{' '}
                <a
                  href={getWhatsAppLink(selectedSubmission.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 font-bold underline"
                >
                  {selectedSubmission.whatsappNumber}
                </a>
              </p>
              <p>
                <strong className="text-white">نوع الطلب:</strong> {selectedSubmission.requestType}
              </p>
              <div>
                <strong className="text-white">روابط التواصل:</strong>
                <ul className="list-disc list-inside mt-1 space-y-0.5">
                  {selectedSubmission.socialLinks.facebook && (
                    <li>فيسبوك: {selectedSubmission.socialLinks.facebook}</li>
                  )}
                  {selectedSubmission.socialLinks.instagram && (
                    <li>إنستغرام: {selectedSubmission.socialLinks.instagram}</li>
                  )}
                  {selectedSubmission.socialLinks.telegram && (
                    <li>تليغرام: {selectedSubmission.socialLinks.telegram}</li>
                  )}
                </ul>
              </div>

              <div>
                <strong className="text-white">الوصف الكامل:</strong>
                <div className="mt-1.5 p-3 rounded-xl bg-black/50 border border-white/10 text-white leading-relaxed">
                  {selectedSubmission.projectDescription || 'لا يوجد وصف.'}
                </div>
              </div>

              {getSafeAudioSource(selectedSubmission) && (
                <div>
                  <strong className="text-white">التسجيل الصوتي المرفق:</strong>
                  <div className="mt-1.5 flex items-center gap-3 p-3 rounded-xl bg-purple-950/20 border border-purple-500/30">
                    <Volume2 className="size-5 text-purple-400 shrink-0" />
                    <audio
                      src={getSafeAudioSource(selectedSubmission)!}
                      controls
                      className="w-full h-8 filter invert hue-rotate-180 brightness-150"
                    />
                    {selectedSubmission.voiceDurationSeconds ? (
                      <span className="text-[11px] font-mono text-cyan-300">
                        ({selectedSubmission.voiceDurationSeconds}s)
                      </span>
                    ) : null}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => exportOrderToPdf(selectedSubmission)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white hover:bg-purple-500"
              >
                <FileText className="size-4" />
                <span>تنزيل PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
