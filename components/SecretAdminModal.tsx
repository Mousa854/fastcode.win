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
} from 'lucide-react';
import { ProjectSubmission } from '@/lib/submissions';
import { exportOrderToPdf, exportAllToExcel, saveToGoogleDrive } from '@/lib/exportUtils';
import { getClientDb } from '@/lib/firebase';
import {
  collection,
  doc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  getDocs,
} from 'firebase/firestore';

interface SecretAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ADMIN_PASSCODE = 'hanbali2005';
const SESSION_AUTH_KEY = 'fastcode_admin_authed';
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

function isSafeImageDataUrl(value?: string): value is string {
  return typeof value === 'string' && SAFE_IMAGE_DATA_URL_RE.test(value.trim());
}

function isSafeAudioDataUrl(value?: string): value is string {
  return typeof value === 'string' && SAFE_AUDIO_DATA_URL_RE.test(value.trim());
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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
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
  const [actionToast, setActionToast] = useState<{ msg: string; kind: 'success' | 'error' } | null>(
    null,
  );
  const allMergedRowsRef = useRef<ProjectSubmission[]>([]);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pageRef = useRef(page);
  const searchQueryRef = useRef(searchQuery);
  const typeFilterRef = useRef(typeFilter);
  const lastFetchedFilterRef = useRef<{ q: string; type: string }>({ q: '', type: 'all' });
  const initialLoadedForOpenRef = useRef(false);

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
      allMergedRowsRef.current = sorted;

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

  const fetchSubmissions = useCallback(
    async (
      nextPage = pageRef.current,
      nextQ = searchQueryRef.current,
      nextType = typeFilterRef.current,
    ): Promise<ProjectSubmission[] | null> => {
      setIsLoading(true);
      try {
        // 1. Fetch from Firestore cloud collection first
        const firestoreRows: ProjectSubmission[] = [];
        try {
          const snap = await getDocs(
            query(collection(getClientDb(), 'submissions'), orderBy('createdAt', 'desc'), limit(100)),
          );
          snap.forEach((d) => {
            firestoreRows.push({ ...(d.data() as ProjectSubmission), id: d.id });
          });
        } catch (fErr) {
          console.warn('Firestore fetch notice:', fErr);
        }

        // 2. Fetch from local API endpoint (up to 100 recent entries)
        const typeParam = nextType === 'all' ? '' : nextType;
        const url = `/api/submissions?page=1&limit=50&q=${encodeURIComponent(nextQ)}&type=${encodeURIComponent(typeParam)}`;
        let serverRows: ProjectSubmission[] = [];
        try {
          const res = await fetch(url);
          if (res.ok) {
            const data = await res.json();
            serverRows = Array.isArray(data.submissions) ? data.submissions : [];
          }
        } catch (apiErr) {
          console.warn('API fetch notice:', apiErr);
        }

        // 3. Merge & Deduplicate (Firestore items take precedence)
        const combinedMap = new Map<string, ProjectSubmission>();
        for (const item of firestoreRows) {
          combinedMap.set(item.id, item);
        }
        for (const item of serverRows) {
          if (!combinedMap.has(item.id)) {
            combinedMap.set(item.id, item);
          }
        }

        lastFetchedFilterRef.current = { q: nextQ, type: nextType };
        return applyFilteredView(Array.from(combinedMap.values()), nextPage, nextQ, nextType);
      } catch (err) {
        console.error('Error fetching submissions:', err);
        setLoadError('تعذر تحميل الطلبات. تحقق من الاتصال وحاول مرة أخرى.');
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [applyFilteredView],
  );

  // Check existing session on mount/open
  useEffect(() => {
    if (!isOpen) {
      initialLoadedForOpenRef.current = false;
      return;
    }

    const timer = setTimeout(() => {
      const isAuthed = sessionStorage.getItem(SESSION_AUTH_KEY) === 'true';
      if (isAuthed) {
        setIsAuthenticated(true);
        if (!initialLoadedForOpenRef.current) {
          initialLoadedForOpenRef.current = true;
          fetchSubmissions(1, searchQueryRef.current, typeFilterRef.current);
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [isOpen, fetchSubmissions]);

  // Real-time Firestore sync listener: instantly receives submissions worldwide in seconds
  useEffect(() => {
    if (!isOpen || !isAuthenticated) {
      return;
    }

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
          setIsLiveConnected(true);
          const liveDocs: ProjectSubmission[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data() as ProjectSubmission;
            liveDocs.push({
              ...data,
              id: docSnap.id,
            });
          });

          applyFilteredView(
            liveDocs,
            pageRef.current,
            searchQueryRef.current,
            typeFilterRef.current,
          );
        },
        (err) => {
          console.warn('Firestore subscription notice, falling back to API:', err);
          setIsLiveConnected(false);
          fetchSubmissions(pageRef.current, searchQueryRef.current, typeFilterRef.current);
        },
      );
    } catch (err) {
      console.warn('Firestore listener setup notice:', err);
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [isOpen, isAuthenticated, applyFilteredView, fetchSubmissions]);

  // Debounced server-side search & filter (300ms)
  useEffect(() => {
    if (!isOpen || !isAuthenticated) return;
    if (
      searchQuery === lastFetchedFilterRef.current.q &&
      typeFilter === lastFetchedFilterRef.current.type
    ) {
      return;
    }

    const timer = setTimeout(() => {
      setPage(1);
      fetchSubmissions(1, searchQuery, typeFilter);
    }, 300);

    return () => clearTimeout(timer);
  }, [isOpen, isAuthenticated, searchQuery, typeFilter, fetchSubmissions]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (passcode.trim() === ADMIN_PASSCODE) {
      initialLoadedForOpenRef.current = true;
      setIsAuthenticated(true);
      sessionStorage.setItem(SESSION_AUTH_KEY, 'true');
      setPasscode('');
      fetchSubmissions(1, searchQuery, typeFilter);
    } else {
      setAuthError('رمز الدخول السري غير صحيح! يرجى إعادة المحاولة.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_AUTH_KEY);
    setIsAuthenticated(false);
    setIsLiveConnected(false);
    setPasscode('');
  };

  const triggerToast = (msg: string, kind: 'success' | 'error' = 'success') => {
    setActionToast({ msg, kind });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setActionToast(null), 3500);
  };

  const triggerSuccessToast = (msg: string) => triggerToast(msg, 'success');

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الطلب نهائياً؟')) return;

    let deletedFromRemote = false;

    try {
      // 1. Delete directly from Cloud Firestore
      try {
        await deleteDoc(doc(getClientDb(), 'submissions', id));
        deletedFromRemote = true;
      } catch (firestoreErr) {
        console.warn('Firestore delete notice:', firestoreErr);
      }

      // 2. Delete from local API
      try {
        const apiRes = await fetch(`/api/submissions?id=${encodeURIComponent(id)}`, {
          method: 'DELETE',
        });
        if (apiRes.ok) {
          deletedFromRemote = true;
        }
      } catch (apiErr) {
        console.warn('API delete notice:', apiErr);
      }

      // 3. Remove from localStorage backup
      try {
        const localDraftsRaw = localStorage.getItem('fastcode_submissions_backup');
        if (localDraftsRaw) {
          const localDrafts: ProjectSubmission[] = JSON.parse(localDraftsRaw);
          const remaining = localDrafts.filter((s) => s.id !== id);
          localStorage.setItem('fastcode_submissions_backup', JSON.stringify(remaining));
        }
      } catch {
        // ignore
      }

      if (!deletedFromRemote) {
        triggerToast('تعذر حذف الطلب من الخادم. يرجى التحقق من الاتصال والمحاولة مجدداً.', 'error');
        return;
      }

      const remainingMerged = allMergedRowsRef.current.filter((s) => s.id !== id);
      applyFilteredView(remainingMerged, pageRef.current, searchQueryRef.current, typeFilterRef.current);
      triggerSuccessToast('تم حذف الطلب بنجاح من قاعدة البيانات.');
    } catch (err) {
      console.error('Error deleting submission:', err);
      triggerToast('حدث خطأ أثناء حذف الطلب.', 'error');
    }
  };

  const fetchAllSubmissionsForExport = async (): Promise<ProjectSubmission[]> => {
    const allRows: ProjectSubmission[] = [];
    const seenIds = new Set<string>();

    // 1. Gather all documents directly from Cloud Firestore
    try {
      const snap = await getDocs(
        query(collection(getClientDb(), 'submissions'), orderBy('createdAt', 'desc')),
      );
      snap.forEach((d) => {
        if (!seenIds.has(d.id)) {
          seenIds.add(d.id);
          allRows.push({ ...(d.data() as ProjectSubmission), id: d.id });
        }
      });
    } catch (fErr) {
      console.warn('Firestore export read notice:', fErr);
    }

    // 2. Gather from server API
    const maxPages = 100;
    for (let currentPage = 1; currentPage <= maxPages; currentPage += 1) {
      try {
        const res = await fetch(`/api/submissions?page=${currentPage}&limit=50`);
        if (!res.ok) break;
        const data = await res.json();
        const rows: ProjectSubmission[] = Array.isArray(data.submissions) ? data.submissions : [];
        for (const item of rows) {
          if (!seenIds.has(item.id)) {
            seenIds.add(item.id);
            allRows.push(item);
          }
        }
        if (!data.hasMore) break;
      } catch {
        break;
      }
    }

    // 3. Local backup
    try {
      const localDraftsRaw = localStorage.getItem('fastcode_submissions_backup');
      if (localDraftsRaw) {
        const localDrafts: ProjectSubmission[] = JSON.parse(localDraftsRaw);
        for (const item of localDrafts) {
          if (!seenIds.has(item.id)) {
            seenIds.add(item.id);
            allRows.push(item);
          }
        }
      }
    } catch {
      // ignore
    }

    return allRows;
  };

  const handleExportExcel = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportTarget('excel');
    try {
      const allSubmissions = await fetchAllSubmissionsForExport();
      exportAllToExcel(allSubmissions);
      triggerSuccessToast('تم تصدير ملف Excel بنجاح!');
    } catch (err) {
      console.error('Error exporting Excel:', err);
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
      console.error('Error saving to Drive:', err);
    } finally {
      setIsExporting(false);
      setExportTarget(null);
    }
  };

  // Clean WhatsApp number for wa.me link
  const getWhatsAppLink = (number: string) => {
    const cleaned = number.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleaned}`;
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT));
  const showLiveConnected = isOpen && isAuthenticated && isLiveConnected;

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
              <div className="flex items-center gap-2">
                <h3 className="font-kufi text-base font-bold text-white">
                  لوحة التحكم السرية · Fast-Code
                </h3>
                <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300 border border-cyan-400/30">
                  سري للمطورين
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
                  <span
                    className={`size-1.5 rounded-full ${
                      showLiveConnected ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-500'
                    }`}
                  />
                  <span>{showLiveConnected ? 'مزامنة سحابية فورية' : 'متصل'}</span>
                </span>
              </div>
              <p className="text-xs text-white/70">
                إدارة طلبات مشاريع العملاء، التصدير، والتحليل الفوري
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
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
        {!isAuthenticated ? (
          /* ========================================================
             SCREEN 1: PASSCODE LOGIN
             ======================================================== */
          <div className="py-14 px-6 flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-6">
            <div className="size-16 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shadow-xl shadow-purple-950/40">
              <Lock className="size-8" />
            </div>

            <div className="space-y-2">
              <h4 className="font-kufi text-xl font-bold text-white">
                منطقة المطورين والإدارة
              </h4>
              <p className="text-xs text-white/75 leading-relaxed">
                هذه اللوحة مخصصة لإدارة طلبات العملاء الواردة إلى Fast-Code. يرجى إدخال رمز الدخول السري للمتابعة.
              </p>
            </div>

            <form onSubmit={handleLogin} className="w-full space-y-4">
              <div className="space-y-1 text-right">
                <label className="block text-xs font-semibold text-white/90">
                  رمز الدخول السري
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setAuthError('');
                  }}
                  autoFocus
                  placeholder="أدخل رمز الدخول..."
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 text-center font-mono tracking-widest"
                />
              </div>

              {authError && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300 text-right animate-in fade-in">
                  <ShieldAlert className="size-4 shrink-0 text-rose-400" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-l from-purple-600 via-fuchsia-600 to-cyan-500 py-3 text-sm font-bold text-white shadow-lg shadow-purple-900/40 hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer"
              >
                الدخول إلى لوحة التحكم
              </button>
            </form>
          </div>
        ) : (
          /* ========================================================
             SCREEN 2: AUTHENTICATED ADMIN DASHBOARD
             ======================================================== */
          <div className="p-4 sm:p-6 space-y-6 max-h-[82vh] overflow-y-auto">
            {/* Action Bar (Search + Exports) */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Search & Filter */}
              <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 size-4 text-zinc-400 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="بحث باسم العميل، الرقم، نوع المشروع..."
                    className="w-full rounded-xl border border-white/10 bg-black/40 pr-10 pl-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none"
                  />
                </div>

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
                  className="rounded-xl border border-white/10 bg-[#12121A] px-3.5 py-2.5 text-xs text-white focus:outline-none cursor-pointer"
                >
                  <option value="all">جميع أنواع الطلبات ({counts?.all ?? total})</option>
                  <option value="موقع إنترنت">مواقع إنترنت ({counts?.website ?? total})</option>
                  <option value="تطبيق جوال">تطبيقات جوال ({counts?.mobile ?? total})</option>
                  <option value="موقع وتطبيق معاً">موقع وتطبيق معاً ({counts?.both ?? total})</option>
                </select>

                <button
                  onClick={() => fetchSubmissions(page, searchQuery, typeFilter)}
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="تحديث البيانات"
                >
                  <RefreshCw className={`size-3.5 ${isLoading ? 'animate-spin text-cyan-400' : ''}`} />
                  <span className="hidden sm:inline">تحديث</span>
                </button>
              </div>

              {/* Global Export Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                {/* 1. Export Excel (SheetJS) */}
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

                {/* 2. Save/Upload to Google Drive */}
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
                      <th className="py-3.5 px-4">نوع الطلب</th>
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
                          لا توجد طلبات مطابقة للبحث حالياً.
                        </td>
                      </tr>
                    ) : (
                      submissions.map((sub, idx) => (
                        <tr
                          key={sub.id}
                          className="hover:bg-white/[0.025] transition-colors group/row"
                        >
                          {/* 1. Number & Date */}
                          <td className="py-3 px-4 font-mono text-[11px] text-zinc-300">
                            <div>#{(page - 1) * PAGE_LIMIT + idx + 1}</div>
                            <div className="text-[10px] text-zinc-500">
                              {new Date(sub.createdAt).toLocaleDateString('ar-SY')}
                            </div>
                          </td>

                          {/* 2. Client & Project Name */}
                          <td className="py-3 px-4">
                            <div className="font-bold text-white text-xs sm:text-sm">
                              {sub.name}
                            </div>
                            <div className="text-[11px] text-purple-300 font-medium">
                              {sub.projectName || 'بدون اسم محدد'}
                              <span className="text-zinc-500"> ({sub.projectType})</span>
                            </div>
                          </td>

                          {/* 3. Interactive WhatsApp Number */}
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

                          {/* 4. Request Type */}
                          <td className="py-3 px-4">
                            <span className="inline-block rounded-full bg-purple-500/15 border border-purple-400/30 px-2.5 py-0.5 text-[10px] font-bold text-purple-300">
                              {sub.requestType}
                            </span>
                          </td>

                          {/* 5. Logo */}
                          <td className="py-3 px-4">
                            {isSafeImageDataUrl(sub.logoBase64) ? (
                              <button
                                onClick={() => setPreviewImage(sub.logoBase64!)}
                                className="group/img relative flex size-9 items-center justify-center rounded-lg border border-white/20 bg-black/40 overflow-hidden cursor-pointer hover:border-cyan-400"
                                title="عرض اللوجو"
                              >
                                <AdminLazyLogo
                                  src={sub.logoBase64}
                                  alt="شعار"
                                  className="size-full object-contain p-0.5"
                                />
                              </button>
                            ) : (
                              <span className="text-[11px] text-zinc-500">لا يوجد</span>
                            )}
                          </td>

                          {/* 6. Voice Recording */}
                          <td className="py-3 px-4">
                            {isSafeAudioDataUrl(sub.voiceAudioBase64) ? (
                              <div className="flex items-center gap-1.5">
                                <audio
                                  src={sub.voiceAudioBase64}
                                  controls
                                  className="h-7 w-32 filter invert hue-rotate-180 brightness-150"
                                />
                              </div>
                            ) : (
                              <span className="text-[11px] text-zinc-500">لا يوجد صوت</span>
                            )}
                          </td>

                          {/* 7. Description */}
                          <td className="py-3 px-4 max-w-[180px]">
                            <p
                              className="truncate text-[11px] text-zinc-300 cursor-pointer hover:text-white"
                              onClick={() => setSelectedSubmission(sub)}
                              title={sub.projectDescription || 'لا يوجد وصف'}
                            >
                              {sub.projectDescription || 'لا يوجد وصف'}
                            </p>
                          </td>

                          {/* 8. Actions */}
                          <td className="py-3 px-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              {/* PDF Download Button */}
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

                              {/* Delete */}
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
                      ))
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
                  onClick={() => applyFilteredView(allMergedRowsRef.current, page - 1, searchQuery, typeFilter)}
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
                  onClick={() => applyFilteredView(allMergedRowsRef.current, page + 1, searchQuery, typeFilter)}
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

              {isSafeAudioDataUrl(selectedSubmission.voiceAudioBase64) && (
                <div>
                  <strong className="text-white">التسجيل الصوتي المرفق:</strong>
                  <div className="mt-1.5 flex items-center gap-3 p-3 rounded-xl bg-purple-950/20 border border-purple-500/30">
                    <Volume2 className="size-5 text-purple-400 shrink-0" />
                    <audio
                      src={selectedSubmission.voiceAudioBase64}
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
