'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  ArrowLeft,
  ExternalLink,
  Trash2,
  CheckCircle2,
  Upload,
  AlertCircle,
  Eye,
  KeyRound,
  Plus,
  X,
  Layers,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BorderBeam } from '@/components/magic/border-beam';
import { CategoryType } from '@/data/projects';
import {
  ADMIN_EMAIL,
  consumeGoogleRedirectResult,
  getClientAuth,
  getGoogleProvider,
  getGoogleSignInErrorMessage,
  signInWithGoogleWithFallback,
} from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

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

// عينات مشاريع 1:1 جاهزة للاختيار السريع في لوحة الإدارة
const PRESET_SAMPLE_PROJECTS: Omit<ShowcaseProject, 'id' | 'createdAt'>[] = [
  {
    title: 'متجر نكست الذكي — NextStore AI',
    category: 'متاجر إلكترونية',
    description: 'متجر فائق السرعة يدعم البحث الدلالي وسلة مشتريات فورية بنسبة 1:1.',
    imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=80',
    demoUrl: 'https://fast-code.win',
    badge: 'متجر 1:1',
  },
  {
    title: 'منصة رؤى المالية والمؤسسية',
    category: 'مواقع شركات',
    description: 'واجهة مؤسسية فاخرة تعكس الثقة والاحترافية بحركات هادئة ونظام حجز.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    demoUrl: 'https://fast-code.win',
    badge: 'مؤسسي 1:1',
  },
  {
    title: 'منصة مديكال كير للرعاية الطبية',
    category: 'تطبيقات ويب',
    description: 'نظام حجز مواعيد وعيادات طبية متكامل مع إشعارات الرسائل الفورية.',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80',
    demoUrl: 'https://fast-code.win',
    badge: 'طبي 1:1',
  },
];

export const DEFAULT_SHOWCASE_PROJECTS: ShowcaseProject[] = [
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

interface SplitShowcaseProps {
  onExploreTemplates?: () => void;
  onSelectCategory?: (category: CategoryType) => void;
}

export default function SplitShowcase({
  onExploreTemplates,
  onSelectCategory,
}: SplitShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'gallery' | 'admin'>('gallery');
  const [projects, setProjects] = useState<ShowcaseProject[]>(DEFAULT_SHOWCASE_PROJECTS);
  const [previewProject, setPreviewProject] = useState<ShowcaseProject | null>(null);
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);

  // حالة المصادقة للوحة التحكم السرية عبر Firebase Auth
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [authErrorMsg, setAuthErrorMsg] = useState('');
  const [openInNewTabUrl, setOpenInNewTabUrl] = useState<string | null>(null);
  const badgeClicksRef = useRef<number[]>([]);

  // نموذج إضافة مشروع جديد
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('مواقع شركات');
  const [newDesc, setNewDesc] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newDemoUrl, setNewDemoUrl] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const res = await fetch('/api/showcase');
        if (res.ok && isMounted) {
          const data = (await res.json()) as { projects?: ShowcaseProject[] };
          if (Array.isArray(data.projects)) {
            setProjects(data.projects);
            try {
              localStorage.setItem('fc_showcase_projects', JSON.stringify(data.projects));
            } catch {
              // تجاهل أخطاء التخزين المحلي
            }
            return;
          }
        }
        const cached = localStorage.getItem('fc_showcase_projects');
        if (cached && isMounted) {
          setProjects(JSON.parse(cached));
        }
      } catch {
        const cached = localStorage.getItem('fc_showcase_projects');
        if (cached && isMounted) {
          setProjects(JSON.parse(cached));
        }
      }
    };

    load();

    const auth = getClientAuth();
    let unsubscribeAuth: (() => void) | undefined;
    if (auth) {
      consumeGoogleRedirectResult(auth).catch((err: unknown) => {
        if (isMounted) setAuthErrorMsg(getGoogleSignInErrorMessage(err));
      });
      unsubscribeAuth = onAuthStateChanged(auth, (user) => {
        if (!isMounted) return;
        const ok = Boolean(user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL);
        setIsAdminUnlocked(ok);
        if (ok) {
          setAuthErrorMsg('');
          setOpenInNewTabUrl(null);
        }
      });
    }

    return () => {
      isMounted = false;
      if (unsubscribeAuth) unsubscribeAuth();
    };
  }, []);

  // النقر 3 مرات على شارة "استعراض المشاريع" لفتح لوحة الإدارة سراً دون إظهار أي أزرار للزوار
  const handleBadgeClick = () => {
    const now = Date.now();
    const recent = badgeClicksRef.current.filter((t) => now - t < 1200);
    recent.push(now);
    badgeClicksRef.current = recent;

    if (recent.length >= 3) {
      badgeClicksRef.current = [];
      setActiveTab((prev) => (prev === 'admin' ? 'gallery' : 'admin'));
    }
  };

  // تسجيل الدخول عبر Google للتحقق من حساب الإدارة
  const handleUnlockAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthErrorMsg('');
    setOpenInNewTabUrl(null);
    const auth = getClientAuth();
    const provider = getGoogleProvider();
    if (!auth || !provider) {
      setAuthErrorMsg('تعذر تهيئة خدمة المصادقة السحابية.');
      return;
    }
    try {
      const outcome = await signInWithGoogleWithFallback(auth, provider);
      if (outcome.status === 'redirecting') return;
      if (outcome.status === 'closed') {
        setAuthErrorMsg('تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.');
        return;
      }
      if (outcome.status === 'popup-blocked-iframe') {
        setOpenInNewTabUrl(outcome.openUrl);
        setAuthErrorMsg(
          'قام المتصفح بحظر النافذة المنبثقة داخل إطار المعاينة. افتح الموقع في نافذة مستقلة لإتمام تسجيل الدخول.',
        );
        return;
      }
      const user = outcome.credential.user;
      if (user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL) {
        setIsAdminUnlocked(true);
      } else {
        setAuthErrorMsg('الحساب المحدد غير مصرح له بإدارة المعرض.');
      }
    } catch (err: unknown) {
      console.error('Google Sign-In error:', err);
      setAuthErrorMsg(getGoogleSignInErrorMessage(err));
    }
  };

  // رفع صورة بنسبة 1:1 من الجهاز وتحويلها إلى Base64
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setFormError('حجم الصورة كبير جداً. الحد الأقصى 5 ميغابايت.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setNewImageUrl(result);
        setFormError('');
      };
      reader.readAsDataURL(file);
    }
  };

  // إضافة مشروع جديد
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!newTitle.trim()) {
      setFormError('يرجى إدخال اسم المشروع.');
      return;
    }
    if (!newImageUrl.trim()) {
      setFormError('يرجى رفع صورة للمشروع بنسبة 1:1 أو إدخال رابط الصورة.');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch('/api/showcase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          category: newCategory,
          description: newDesc,
          imageUrl: newImageUrl,
          demoUrl: newDemoUrl,
          badge: '1:1 Square',
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { project: ShowcaseProject };
        setProjects((prev) => [data.project, ...prev]);
        localStorage.setItem(
          'fc_showcase_projects',
          JSON.stringify([data.project, ...projects]),
        );

        setFormSuccess(true);
        setNewTitle('');
        setNewDesc('');
        setNewImageUrl('');
        setNewDemoUrl('');
        setImagePreview(null);
        setTimeout(() => setFormSuccess(false), 3000);
      } else {
        const localProj: ShowcaseProject = {
          id: `proj-${Date.now()}`,
          title: newTitle.trim(),
          category: newCategory,
          description: newDesc.trim(),
          imageUrl: newImageUrl,
          demoUrl: newDemoUrl.trim(),
          badge: '1:1 Square',
          createdAt: new Date().toISOString(),
        };
        const updated = [localProj, ...projects];
        setProjects(updated);
        localStorage.setItem('fc_showcase_projects', JSON.stringify(updated));
        setFormSuccess(true);
        setNewTitle('');
        setNewDesc('');
        setNewImageUrl('');
        setNewDemoUrl('');
        setImagePreview(null);
        setTimeout(() => setFormSuccess(false), 3000);
      }
    } catch {
      setFormError('تعذر الحفظ في الخادم، يرجى المحاولة ثانية.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // حذف مشروع
  const handleDeleteProject = async (id: string) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا المشروع من المعرض العام؟')) {
      return;
    }
    try {
      await fetch(`/api/showcase?id=${id}`, { method: 'DELETE' });
    } catch {
      // تجاهل أخطاء الشبكة
    }
    const filtered = projects.filter((p) => p.id !== id);
    setProjects(filtered);
    localStorage.setItem('fc_showcase_projects', JSON.stringify(filtered));
  };

  // إضافة عينة جاهزة بضغطة زر
  const handleAddSample = async (sample: (typeof PRESET_SAMPLE_PROJECTS)[0]) => {
    try {
      const res = await fetch('/api/showcase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sample),
      });
      if (res.ok) {
        const data = (await res.json()) as { project: ShowcaseProject };
        setProjects((prev) => [data.project, ...prev]);
      } else {
        const localProj: ShowcaseProject = {
          ...sample,
          id: `sample-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        setProjects((prev) => [localProj, ...prev]);
      }
    } catch {
      const localProj: ShowcaseProject = {
        ...sample,
        id: `sample-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setProjects((prev) => [localProj, ...prev]);
    }
  };

  // التمرير لقسم التواصل
  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="showcase"
      className="relative w-full overflow-hidden border-t border-white/[0.08] bg-[#07070B] pt-24 pb-16 sm:py-24 lg:py-28 text-white scroll-mt-24 sm:scroll-mt-28 lg:scroll-mt-32"
    >
      {/* توهجات خلفية سينمائية هادئة */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[min(900px,140vw)] rounded-full bg-cyan-600/[0.07] blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-[min(800px,130vw)] rounded-full bg-purple-600/[0.07] blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ========================================================
            رأس قسم: استعراض المشاريع مع العنوان الجذاب والسوب تايتل الراقي
            ======================================================== */}
        <div className="text-center space-y-4 mb-12 sm:mb-16">
          {/* شارة: استعراض المشاريع (النقر 3 مرات يفتح لوحة الإدارة سراً لصاحب الموقع) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleBadgeClick}
            title="استعراض المشاريع"
            className="inline-flex cursor-pointer select-none items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-bold text-cyan-300 backdrop-blur-md transition-colors hover:border-cyan-400/50"
          >
            <span className="size-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-kufi">استعراض المشاريع</span>
          </motion.div>

          {/* العنوان الجديد الجذاب والمحفز */}
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-kufi text-3xl sm:text-5xl lg:text-[3.25rem] font-black text-white leading-tight tracking-tight max-w-4xl mx-auto"
          >
            ابتكارات رقمية استثنائية
            <span className="block mt-1.5 sm:mt-2.5 bg-gradient-to-r from-cyan-300 via-indigo-300 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.25)]">
              تُحدث فارقاً حقيقياً لمشروعك
            </span>
          </motion.h2>

          {/* السوب تايتل الجديد الاحترافي والمقنع */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-cairo text-xs sm:text-sm md:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed"
          >
            نُطوّر منصات ويب وتطبيقات فائقة السرعة تجمع بين الذكاء الاصطناعي والتصميم العصري، مُصممة لترتقي بنجاح أعمالك وتجذب عملاءك من اللحظة الأولى.
          </motion.p>
        </div>

        {/* ========================================================
            المحتوى الرئيسي: المعرض العام (الموقع) أو لوحة التحكم السرية
            ======================================================== */}
        <AnimatePresence mode="wait">
          {activeTab === 'gallery' ? (
            <motion.div
              key="gallery-view"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              {projects.length === 0 ? (
                /* ========================================================
                   بطاقة الحالة المجهزة للزوار (خالية من أزرار الإدارة)
                   ======================================================== */
                <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-[#0C0C14]/85 p-8 sm:p-12 text-center shadow-2xl backdrop-blur-xl relative overflow-hidden">
                  <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 size-48 rounded-full bg-cyan-500/10 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-20 left-1/2 -translate-x-1/2 size-48 rounded-full bg-purple-500/10 blur-3xl" />

                  <div className="relative z-10 flex flex-col items-center">
                    {/* أيقونة مميزة ونظيفة */}
                    <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-cyan-500/30 bg-[#0A192F] text-cyan-400 shadow-inner">
                      <Sparkles className="size-8 stroke-[1.5]" />
                    </div>

                    <h3 className="font-kufi text-xl sm:text-2xl font-bold text-white mb-2">
                      نماذج أعمالنا الحصرية تُعرض قريباً
                    </h3>

                    <p className="font-cairo text-xs sm:text-sm text-zinc-400 max-w-md mx-auto mb-6 leading-relaxed">
                      نعمل باستمرار على توثيق وعرض أحدث مشاريعنا المبتكرة لعملائنا. تواصل معنا اليوم لبناء فكرتك وتحويلها إلى واقع رقمي مبهر.
                    </p>

                    {/* زر موجه للزوار للطلب والتواصل */}
                    <button
                      onClick={scrollToContact}
                      className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-500 via-blue-600 to-indigo-600 px-7 py-3 font-kufi text-xs sm:text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
                    >
                      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                      <span>اطلب مشروعك الخاص الآن</span>
                    </button>
                  </div>

                  <BorderBeam size={90} duration={6} colorFrom="#22d3ee" colorTo="#a855f7" />
                </div>
              ) : (
                /* ========================================================
                   شبكة عرض المشاريع المربعة بنسبة 1:1
                   ======================================================== */
                <div className="space-y-8">
                  <div
                    className={
                      projects.length === 1
                        ? 'mx-auto max-w-xl'
                        : projects.length === 2
                        ? 'mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2'
                        : 'grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3'
                    }
                  >
                    {projects.map((project, idx) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0E0E14] transition-all duration-300 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-900/20"
                      >
                        {/* حاوية الصورة المربعة بنسبة 1:1 */}
                        <div
                          onClick={() => {
                            if (project.screens && project.screens.length > 0) {
                              setPreviewProject(project);
                              setActiveScreenIndex(0);
                            }
                          }}
                          className={`relative aspect-square w-full overflow-hidden bg-black/60 ${
                            project.screens && project.screens.length > 0 ? 'cursor-pointer' : ''
                          }`}
                        >
                          {project.imageUrl ? (
                            <Image
                              src={project.imageUrl}
                              alt={project.title}
                              fill
                              referrerPolicy="no-referrer"
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex size-full items-center justify-center bg-zinc-900 text-zinc-600">
                              <Layers className="size-16" />
                            </div>
                          )}

                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E14] via-[#0E0E14]/25 to-transparent" />

                          <div className="absolute top-3 right-3 flex items-center gap-1.5">
                            <span className="rounded-lg border border-cyan-400/30 bg-black/65 px-2.5 py-1 font-kufi text-[11px] font-bold text-cyan-300 backdrop-blur-md">
                              {project.category}
                            </span>
                          </div>

                          {project.screens && project.screens.length > 1 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPreviewProject(project);
                                setActiveScreenIndex(0);
                              }}
                              className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1 font-kufi text-[11px] font-bold text-white backdrop-blur-md hover:border-cyan-400/50 hover:text-cyan-300 transition-colors cursor-pointer"
                            >
                              <Eye className="size-3.5" />
                              <span>استعراض {project.screens.length} شاشات</span>
                            </button>
                          )}
                        </div>

                        {/* تفاصيل المشروع */}
                        <div className="flex flex-1 flex-col p-4 sm:p-5">
                          <h4 className="font-kufi text-base sm:text-lg font-bold text-white mb-1.5 group-hover:text-cyan-300 transition-colors">
                            {project.title}
                          </h4>
                          {project.description && (
                            <p className="font-cairo text-xs sm:text-[13px] text-zinc-300 mb-4 leading-relaxed">
                              {project.description}
                            </p>
                          )}

                          <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-3 gap-2">
                            {project.demoUrl ? (
                              project.demoUrl.startsWith('/') ? (
                                <Link
                                  href={project.demoUrl}
                                  className="inline-flex items-center gap-1.5 font-kufi text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                                >
                                  <span>معاينة حية</span>
                                  <ArrowLeft className="size-3.5" />
                                </Link>
                              ) : project.demoUrl === '#contact' ? (
                                <button
                                  type="button"
                                  onClick={scrollToContact}
                                  className="inline-flex items-center gap-1.5 font-kufi text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                                >
                                  <span>معاينة حية</span>
                                  <ArrowLeft className="size-3.5" />
                                </button>
                              ) : (
                                <a
                                  href={project.demoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 font-kufi text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                                >
                                  <span>معاينة حية</span>
                                  <ExternalLink className="size-3.5" />
                                </a>
                              )
                            ) : (
                              <span className="font-cairo text-[11px] text-zinc-500">
                                مشروع منجز
                              </span>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                if (onSelectCategory) {
                                  onSelectCategory(project.category as CategoryType);
                                } else {
                                  scrollToContact();
                                }
                              }}
                              className="rounded-lg bg-white/5 hover:bg-white/10 px-3 py-1 font-kufi text-xs text-white transition-colors cursor-pointer"
                            >
                              اطلب مثله
                            </button>
                          </div>
                        </div>

                        <BorderBeam size={80} duration={idx % 2 === 0 ? 7 : 9} colorFrom="#22d3ee" colorTo="#a855f7" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            /* ========================================================
               لوحة التحكم للإدارة (تفتح سراً للنقر 3 مرات على الشارة)
               ======================================================== */
            <motion.div
              key="admin-view"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-3xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-kufi text-xs text-purple-300 font-bold flex items-center gap-1.5">
                  <KeyRound className="size-3.5" />
                  لوحة إدارة المشاريع السرية
                </span>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-kufi text-xs text-zinc-300 hover:bg-white/10"
                >
                  <X className="size-3.5" />
                  <span>العودة للمعرض العام</span>
                </button>
              </div>

              {!isAdminUnlocked ? (
                /* مصادقة Google للإدارة */
                <div className="rounded-3xl border border-purple-500/25 bg-[#0C0C14]/90 p-8 sm:p-10 text-center shadow-2xl backdrop-blur-xl">
                  <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-950/40 text-purple-400">
                    <KeyRound className="size-7" />
                  </div>
                  <h3 className="font-kufi text-xl font-bold text-white mb-2">
                    لوحة تحكم إدارة المشاريع
                  </h3>
                  <p className="font-cairo text-xs sm:text-sm text-zinc-400 mb-6">
                    سجّل الدخول بحساب Google المعتمد للإدارة للوصول إلى لوحة رفع وإدارة المشاريع.
                  </p>

                  <form onSubmit={handleUnlockAdmin} className="mx-auto max-w-sm space-y-4">
                    {authErrorMsg && (
                      <div className="space-y-2.5">
                        <p className="font-cairo text-xs text-rose-400">{authErrorMsg}</p>
                        {openInNewTabUrl && (
                          <a
                            href={openInNewTabUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 py-2.5 px-4 font-cairo text-xs font-bold text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                          >
                            <ExternalLink className="size-3.5" />
                            <span>فتح الموقع في نافذة مستقلة</span>
                          </a>
                        )}
                      </div>
                    )}
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-gradient-to-l from-purple-600 to-pink-600 py-3 font-kufi text-sm font-bold text-white shadow-lg shadow-purple-900/30 transition-transform active:scale-[0.98] cursor-pointer"
                    >
                      تسجيل الدخول بحساب Google
                    </button>
                  </form>
                </div>
              ) : (
                /* لوحة التحكم لإضافة وإدارة المشاريع */
                <div className="space-y-8">
                  {/* صندوق إضافة مشروع جديد */}
                  <div className="rounded-3xl border border-white/10 bg-[#0C0C14]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
                          <Plus className="size-5" />
                        </div>
                        <div>
                          <h3 className="font-kufi text-base sm:text-lg font-bold text-white">
                            إضافة مشروع جديد بنسبة 1:1
                          </h3>
                          <p className="font-cairo text-xs text-zinc-400">
                            سيتم نشر المشروع مباشرة في المعرض العام للموقع
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => setActiveTab('gallery')}
                        className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-kufi text-xs text-zinc-300 hover:bg-white/10"
                      >
                        <Eye className="size-3.5" />
                        <span>معاينة المعرض</span>
                      </button>
                    </div>

                    {formSuccess && (
                      <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/15 p-3 text-xs text-emerald-300 font-medium">
                        <CheckCircle2 className="size-4 shrink-0 text-emerald-400" />
                        <span>تمت إضافة المشروع ونشره بنجاح في المعرض العام!</span>
                      </div>
                    )}

                    {formError && (
                      <div className="mb-6 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/15 p-3 text-xs text-rose-300 font-medium">
                        <AlertCircle className="size-4 shrink-0 text-rose-400" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <form onSubmit={handleAddProject} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block font-kufi text-xs font-bold text-zinc-300">
                            اسم المشروع *
                          </label>
                          <input
                            type="text"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            placeholder="مثال: متجر نكست الذكي..."
                            className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none"
                            required
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="new-project-category" className="block font-kufi text-xs font-bold text-zinc-300">
                            التصنيف *
                          </label>
                          <select
                            id="new-project-category"
                            aria-label="تصنيف المشروع"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-cyan-400 focus:outline-none"
                          >
                            <option value="مواقع شركات">مواقع شركات</option>
                            <option value="متاجر إلكترونية">متاجر إلكترونية</option>
                            <option value="تطبيقات ذكاء اصطناعي">تطبيقات ذكاء اصطناعي</option>
                            <option value="لوحات تحكم">لوحات تحكم</option>
                            <option value="تطبيقات ويب">تطبيقات ويب</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-kufi text-xs font-bold text-zinc-300">
                          وصف المشروع
                        </label>
                        <textarea
                          value={newDesc}
                          onChange={(e) => setNewDesc(e.target.value)}
                          rows={2}
                          placeholder="وصف مختصر لمزايا المشروع..."
                          className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block font-kufi text-xs font-bold text-zinc-300">
                          صورة المشروع بنسبة 1:1 المربعة *
                        </label>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                          <div
                            onClick={() => fileInputRef.current?.click()}
                            className="flex flex-col items-center justify-center p-5 rounded-2xl border-2 border-dashed border-white/20 bg-black/40 hover:border-cyan-400/50 hover:bg-cyan-950/10 transition-colors cursor-pointer text-center group"
                          >
                            <Upload className="size-7 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                            <p className="font-kufi text-xs font-bold text-white mb-1">
                              انقر لرفع صورة مربعة (1:1)
                            </p>
                            <span className="font-cairo text-[11px] text-zinc-400">
                              PNG, JPG, WEBP حتى 5MB
                            </span>
                            <input
                              type="file"
                              ref={fileInputRef}
                              onChange={handleImageUpload}
                              accept="image/*"
                              className="hidden"
                            />
                          </div>

                          <div className="space-y-2">
                            <input
                              type="url"
                              value={newImageUrl.startsWith('data:') ? '' : newImageUrl}
                              onChange={(e) => {
                                setNewImageUrl(e.target.value);
                                setImagePreview(e.target.value);
                              }}
                              placeholder="أو ضع رابط صورة خارجية مباشرة..."
                              className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none"
                            />

                            {imagePreview ? (
                              <div className="relative size-28 rounded-xl overflow-hidden border border-cyan-400/40 shadow-md">
                                <Image
                                  src={imagePreview}
                                  alt="معاينة 1:1"
                                  fill
                                  referrerPolicy="no-referrer"
                                  className="object-cover"
                                />
                                <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 font-mono text-[9px] text-cyan-300">
                                  1:1 Preview
                                </span>
                              </div>
                            ) : (
                              <div className="flex size-28 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-zinc-600 text-xs">
                                معاينة 1:1
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-kufi text-xs font-bold text-zinc-300">
                          رابط المشروع الحي (اختياري)
                        </label>
                        <input
                          type="url"
                          value={newDemoUrl}
                          onChange={(e) => setNewDemoUrl(e.target.value)}
                          placeholder="https://example.com"
                          className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full rounded-xl bg-gradient-to-l from-cyan-500 via-blue-600 to-indigo-600 py-3 font-kufi text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                        >
                          {isSubmitting ? 'جاري الحفظ والنشر...' : 'حفظ ونشر المشروع في المعرض العام'}
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* قائمة المشاريع الحالية وإدارتها */}
                  <div className="rounded-3xl border border-white/10 bg-[#0C0C14]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <h4 className="font-kufi text-sm sm:text-base font-bold text-white">
                        المشاريع المنشورة حالياً ({projects.length})
                      </h4>

                      <div className="flex items-center gap-2">
                        <span className="font-cairo text-xs text-zinc-400 hidden sm:inline">
                          إضافة عينة تجريبية:
                        </span>
                        <button
                          onClick={() => handleAddSample(PRESET_SAMPLE_PROJECTS[0])}
                          className="rounded-lg border border-cyan-500/30 bg-cyan-950/40 px-2.5 py-1 font-kufi text-[11px] font-bold text-cyan-300 hover:bg-cyan-500/20"
                        >
                          + متجر ذكي
                        </button>
                        <button
                          onClick={() => handleAddSample(PRESET_SAMPLE_PROJECTS[1])}
                          className="rounded-lg border border-purple-500/30 bg-purple-950/40 px-2.5 py-1 font-kufi text-[11px] font-bold text-purple-300 hover:bg-purple-500/20"
                        >
                          + منصة مالية
                        </button>
                      </div>
                    </div>

                    {projects.length === 0 ? (
                      <p className="font-cairo text-xs text-zinc-400 py-6 text-center">
                        لا توجد مشاريع مضافة حتى الآن. يمكنك إضافة مشروع جديد من النموذج أعلاه أو الضغط على العينات السريعة.
                      </p>
                    ) : (
                      <div className="divide-y divide-white/5 space-y-2">
                        {projects.map((proj) => (
                          <div
                            key={proj.id}
                            className="flex items-center justify-between pt-3 gap-3"
                          >
                            <div className="flex items-center gap-3">
                              <div className="relative size-12 shrink-0 rounded-lg overflow-hidden border border-white/10 bg-black">
                                {proj.imageUrl && (
                                  <Image
                                    src={proj.imageUrl}
                                    alt={proj.title}
                                    fill
                                    referrerPolicy="no-referrer"
                                    className="object-cover"
                                  />
                                )}
                              </div>
                              <div>
                                <h5 className="font-kufi text-xs sm:text-sm font-bold text-white">
                                  {proj.title}
                                </h5>
                                <span className="font-cairo text-[11px] text-cyan-400">
                                  {proj.category}
                                </span>
                              </div>
                            </div>

                            <button
                              onClick={() => handleDeleteProject(proj.id)}
                              className="flex size-8 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                              title="حذف المشروع"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* نافذة استعراض شاشات المشروع المتعددة */}
      <AnimatePresence>
        {previewProject && previewProject.screens && previewProject.screens.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setPreviewProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0C0C14] shadow-2xl"
            >
              {/* رأس النافذة */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                <div>
                  <h3 className="font-kufi text-base sm:text-lg font-bold text-white">
                    {previewProject.title}
                  </h3>
                  <p className="font-cairo text-xs text-zinc-400">
                    {previewProject.screens[activeScreenIndex]?.label}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {previewProject.demoUrl && (
                    previewProject.demoUrl.startsWith('/') ? (
                      <Link
                        href={previewProject.demoUrl}
                        onClick={() => setPreviewProject(null)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-l from-cyan-500 to-indigo-600 px-4 py-2 font-kufi text-xs font-bold text-white shadow-md hover:opacity-95"
                      >
                        <span>فتح المعاينة التفاعلية</span>
                        <ArrowLeft className="size-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={previewProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-l from-cyan-500 to-indigo-600 px-4 py-2 font-kufi text-xs font-bold text-white shadow-md hover:opacity-95"
                      >
                        <span>فتح المعاينة التفاعلية</span>
                        <ExternalLink className="size-3.5" />
                      </a>
                    )
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/15 hover:text-white cursor-pointer"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              {/* تبويبات الشاشات */}
              <div className="flex items-center gap-2 overflow-x-auto border-b border-white/10 bg-black/40 px-5 py-2.5 no-scrollbar">
                {previewProject.screens.map((screen, idx) => (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => setActiveScreenIndex(idx)}
                    className={`rounded-lg px-3 py-1.5 font-kufi text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeScreenIndex === idx
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                        : 'text-zinc-400 hover:bg-white/5 hover:text-white border border-transparent'
                    }`}
                  >
                    {idx + 1}. {screen.label}
                  </button>
                ))}
              </div>

              {/* معاينة الصورة القابلة للتمرير */}
              <div className="flex-1 overflow-y-auto bg-[#07070B] p-4 sm:p-6">
                <div className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 shadow-xl">
                  <Image
                    src={previewProject.screens[activeScreenIndex]?.src || previewProject.imageUrl}
                    alt={previewProject.screens[activeScreenIndex]?.label || previewProject.title}
                    width={1400}
                    height={2200}
                    referrerPolicy="no-referrer"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
