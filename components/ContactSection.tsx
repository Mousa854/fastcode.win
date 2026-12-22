'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  MessageCircle,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  Clock,
  ShieldCheck,
  Upload,
  X,
  Globe,
  Smartphone,
  Layers,
  Facebook,
  Instagram,
  Send,
  AlertCircle,
  Mic,
  Square,
  RotateCcw,
  Trash2,
  Volume2,
} from 'lucide-react';
import { DotPattern } from '@/components/magic/dot-pattern';
import { MagicCard } from '@/components/magic/magic-card';
import { ContactSectionSkeleton } from '@/components/SectionSkeletons';
import { ProjectSubmission } from '@/lib/submissions';
import { compressImageToDataUrl } from '@/lib/image';

export const OWNER_WHATSAPP_NUMBER = '963953583220';
export const OWNER_WHATSAPP_URL = 'https://wa.me/963953583220?s=t';

interface ContactSectionProps {
  prefilledDesign?: string;
  sectionId?: string;
  isLoading?: boolean;
}

const STORAGE_BACKUP_KEY = 'fastcode_submissions_backup';

const COUNTRY_CODES = [
  { code: '+963', label: 'سوريا (+963)', defaultPhone: '09' },
  { code: '+966', label: 'السعودية (+966)', defaultPhone: '05' },
  { code: '+971', label: 'الإمارات (+971)', defaultPhone: '05' },
  { code: '+962', label: 'الأردن (+962)', defaultPhone: '07' },
  { code: '+961', label: 'لبنان (+961)', defaultPhone: '03' },
  { code: '+90', label: 'تركيا (+90)', defaultPhone: '05' },
  { code: '+20', label: 'مصر (+20)', defaultPhone: '01' },
];

export default function ContactSection({
  prefilledDesign,
  sectionId = 'contact',
  isLoading = false,
}: ContactSectionProps) {
  // Form State
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+963');
  const [phoneNumber, setPhoneNumber] = useState('09');
  const [projectType, setProjectType] = useState('');
  const [projectName, setProjectName] = useState('');
  const [logoBase64, setLogoBase64] = useState<string | undefined>(undefined);
  const [logoFileName, setLogoFileName] = useState<string | undefined>(undefined);
  const [facebook, setFacebook] = useState('');
  const [instagram, setInstagram] = useState('');
  const [telegram, setTelegram] = useState('');
  const [requestType, setRequestType] = useState<'موقع إنترنت' | 'تطبيق جوال' | 'موقع وتطبيق معاً'>(
    'موقع وتطبيق معاً',
  );
  const [projectDescription, setProjectDescription] = useState(
    prefilledDesign ? `أرغب في تصميم وبرمجة مشروع مشابه لنموذج: ${prefilledDesign}` : '',
  );

  // Integrated Voice Recorder State
  const [voiceAudioBase64, setVoiceAudioBase64] = useState<string | undefined>(undefined);
  const [voiceDuration, setVoiceDuration] = useState<number>(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isDescriptionFocused, setIsDescriptionFocused] = useState(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const recordingDurationRef = useRef(0);

  // Status & Modal State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [notification, setNotification] = useState<{ msg: string; type: 'success' | 'info' } | null>(
    null,
  );
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  // Pointer position for ambient glow
  const sectionRef = useRef<HTMLElement>(null);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);
  const [isPointerIn, setIsPointerIn] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setPointerPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsPointerIn(true);
  };

  const handlePointerLeave = () => {
    setIsPointerIn(false);
  };

  const showToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Audio cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  // Voice Recording Functions
  const startRecording = async () => {
    setPermissionError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setPermissionError('متصفحك لا يدعم ميزة تسجيل الصوت المباشر.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];

      let mimeType = 'audio/webm';
      if (!MediaRecorder.isTypeSupported('audio/webm')) {
        if (MediaRecorder.isTypeSupported('audio/mp4')) {
          mimeType = 'audio/mp4';
        } else {
          mimeType = '';
        }
      }

      const options = mimeType ? { mimeType } : undefined;
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: mimeType || 'audio/webm',
        });

        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64Data = reader.result as string;
          setVoiceAudioBase64(base64Data);
          setVoiceDuration(recordingDurationRef.current);
          showToast('تم حفظ التسجيل الصوتي بنجاح!', 'info');
        };

        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start(250);
      setIsRecording(true);
      setRecordingDuration(0);
      recordingDurationRef.current = 0;

      timerIntervalRef.current = setInterval(() => {
        recordingDurationRef.current += 1;
        setRecordingDuration(recordingDurationRef.current);
      }, 1000);
    } catch (err: unknown) {
      console.error('Error accessing microphone:', err);
      setPermissionError('تعذر الوصول إلى الميكروفون. يرجى السماح بالإذن في إعدادات المتصفح.');
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const deleteRecording = () => {
    setVoiceAudioBase64(undefined);
    setVoiceDuration(0);
    setRecordingDuration(0);
    recordingDurationRef.current = 0;
  };

  const formatAudioTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle Logo file upload
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('يرجى اختيار ملف صورة صالح.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('حجم ملف الشعار كبير جداً. الحد الأقصى المسموح 5 ميجابايت.');
      return;
    }

    const compressedDataUrl = await compressImageToDataUrl(file, 512, 0.82);
    setLogoBase64(compressedDataUrl);
    setLogoFileName(file.name);
    setErrorMessage('');
    showToast('تم تحميل صورة الشعار بنجاح!', 'info');
  };

  const handleRemoveLogo = () => {
    setLogoBase64(undefined);
    setLogoFileName(undefined);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Assemble full international WhatsApp number
  const fullWhatsAppNumber = `${countryCode}${phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber}`;

  // Direct WhatsApp Link to owner
  const directWhatsAppUrl = OWNER_WHATSAPP_URL;

  // Action: Submit Form (Strict Firestore Cloud Persistence + API Backup)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('يرجى كتابة الاسم الكامل.');
      return;
    }

    if (!phoneNumber.trim() || phoneNumber.length < 5) {
      setErrorMessage('يرجى إدخال رقم واتساب صحيح للتواصل.');
      return;
    }

    setIsSubmitting(true);

    const subId = `sub_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const submissionPayload: ProjectSubmission = {
      id: subId,
      createdAt: new Date().toISOString(),
      name: name.trim(),
      whatsappNumber: fullWhatsAppNumber,
      countryCode,
      phoneNumber: phoneNumber.trim(),
      projectType: projectType.trim() || 'عام',
      projectName: projectName.trim() || 'مشروع مخصص',
      logoBase64: logoBase64 || '',
      logoFileName: logoFileName || '',
      socialLinks: {
        facebook: facebook.trim() || '',
        instagram: instagram.trim() || '',
        telegram: telegram.trim() || '',
      },
      requestType: (requestType as 'موقع إنترنت' | 'تطبيق جوال' | 'موقع وتطبيق معاً') || 'موقع وتطبيق معاً',
      projectDescription: projectDescription.trim(),
      voiceAudioBase64: voiceAudioBase64 || '',
      voiceDurationSeconds: voiceDuration || 0,
      status: 'جديد',
    };

    const MAX_FIRESTORE_BYTES = 900_000;
    const estimateBytes = (obj: ProjectSubmission) => new TextEncoder().encode(JSON.stringify(obj)).length;

    let firestoreSaved = false;
    let apiSaved = false;

    try {
      // 1. Send directly to Google Cloud Firestore for instant worldwide delivery
      let firestorePayload: ProjectSubmission = submissionPayload;
      if (estimateBytes(firestorePayload) > MAX_FIRESTORE_BYTES) {
        const dropped: string[] = [];
        firestorePayload = { ...submissionPayload };
        if (firestorePayload.voiceAudioBase64) {
          firestorePayload.voiceAudioBase64 = '';
          dropped.push('التسجيل الصوتي');
        }
        if (estimateBytes(firestorePayload) > MAX_FIRESTORE_BYTES && firestorePayload.logoBase64) {
          firestorePayload.logoBase64 = '';
          dropped.push('صورة الشعار');
        }
        if (dropped.length > 0) {
          firestorePayload.projectDescription = [
            firestorePayload.projectDescription,
            `[ملاحظة: تعذر إرفاق (${dropped.join(' و ')}) بسبب تجاوز الحد السحابي، يرجى استلامه من العميل عبر واتساب]`,
          ]
            .filter(Boolean)
            .join('\n');
        }
      }

      try {
        const [{ getClientDb }, { doc, setDoc }] = await Promise.all([
          import('@/lib/firebase'),
          import('firebase/firestore'),
        ]);
        await setDoc(doc(getClientDb(), 'submissions', subId), firestorePayload);
        firestoreSaved = true;
      } catch (firestoreErr) {
        console.warn('Firestore direct write notice:', firestoreErr);
      }

      // 2. Also register in Backend Database API
      try {
        const apiRes = await fetch('/api/submissions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submissionPayload),
        });
        if (apiRes.ok) {
          apiSaved = true;
        }
      } catch (apiErr) {
        console.warn('API backend save notice:', apiErr);
      }

      // 3. Keep client backup in LocalStorage (avoid failing silently on quota exceeded)
      try {
        const existingRaw = localStorage.getItem(STORAGE_BACKUP_KEY);
        const existing: ProjectSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
        localStorage.setItem(
          STORAGE_BACKUP_KEY,
          JSON.stringify([firestorePayload, ...existing].slice(0, 10)),
        );
      } catch {
        // ignore quota errors
      }

      if (!firestoreSaved && !apiSaved) {
        setErrorMessage(
          'تعذر إرسال طلبك إلى الخادم حالياً. يرجى التحقق من الاتصال بالإنترنت وإعادة المحاولة أو التواصل معنا مباشرة عبر واتساب.',
        );
        return;
      }

      setIsSubmitted(true);
    } catch (err: unknown) {
      console.error('Submit error:', err);
      setErrorMessage(
        'حدث خطأ غير متوقع أثناء إرسال الطلب. يرجى المحاولة مجدداً أو التواصل معنا مباشرة عبر واتساب.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setName('');
    setPhoneNumber('09');
    setProjectType('');
    setProjectName('');
    setFacebook('');
    setInstagram('');
    setTelegram('');
    setProjectDescription('');
    setLogoBase64(undefined);
    setLogoFileName(undefined);
    setVoiceAudioBase64(undefined);
    setVoiceDuration(0);
  };

  if (isLoading) {
    return <ContactSectionSkeleton sectionId={sectionId} />;
  }

  return (
    <section
      ref={sectionRef}
      id={sectionId || undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="pt-24 pb-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative isolate overflow-hidden bg-[#0A0A0A] scroll-mt-24 sm:scroll-mt-28 lg:scroll-mt-32"
    >
      {/* Dynamic Ambient Aura following pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300"
        style={{
          opacity: isPointerIn && pointerPos ? 1 : 0,
          background: pointerPos
            ? `radial-gradient(550px circle at ${pointerPos.x}px ${pointerPos.y}px, rgba(34, 211, 238, 0.16), rgba(168, 85, 247, 0.14), rgba(236, 72, 153, 0.09), transparent 70%)`
            : 'none',
        }}
      />

      <DotPattern
        width={28}
        height={28}
        className="text-white/[0.08] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]"
      />

      {/* Background Ambient Glow */}
      <div
        className="contact-ambient-glow pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-t from-purple-600/15 via-cyan-500/10 to-transparent blur-[140px] rounded-full -z-10"
        aria-hidden="true"
      />

      {/* Floating Toast Notification */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[80] flex items-center gap-2 rounded-2xl border border-white/20 bg-[#12121A]/95 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="size-4 text-emerald-400" />
          <span>{notification.msg}</span>
        </div>
      )}

      {/* ========================================================
         WHATSAPP INTERACTIVE MODAL (Requirement 3)
         ======================================================== */}
      {isWhatsAppModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
            onClick={() => setIsWhatsAppModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-purple-500/40 bg-[#0E0E15] p-6 text-center text-white shadow-2xl shadow-purple-950/60 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setIsWhatsAppModalOpen(false)}
              className="absolute left-4 top-4 rounded-xl p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="size-5" />
            </button>

            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-purple-600/25 via-blue-600/20 to-cyan-500/25 text-cyan-300 shadow-xl shadow-purple-950/40">
              <MessageCircle className="size-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-kufi text-lg font-bold text-white">
                التواصل المباشر مع Fast-Code
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-tajawal">
                أهلاً بك. يمكنك طلب خدمتك عبر تعبئة البيانات في النموذج، وإذا احتجت إلى مساعدة سريعة يمكنك الانتقال إلى التواصل المباشر.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {/* زر 1: ملء البيانات */}
              <button
                type="button"
                onClick={() => {
                  setIsWhatsAppModalOpen(false);
                  const nameEl = document.getElementById('name');
                  nameEl?.focus();
                  nameEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-3 text-xs font-bold text-white transition-all cursor-pointer hover:border-purple-400/40"
              >
                ملء البيانات
              </button>

              {/* زر 2: الانتقال للواتساب */}
              <button
                type="button"
                onClick={() => {
                  window.open(directWhatsAppUrl, '_blank', 'noopener,noreferrer');
                  setIsWhatsAppModalOpen(false);
                }}
                className="rounded-xl bg-gradient-to-l from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 px-4 py-3 text-xs font-bold text-white shadow-lg shadow-purple-900/40 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>الانتقال للواتساب</span>
                <ArrowLeft className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="group/header-badge relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-purple-300 transition-all duration-300 hover:border-purple-400/50 hover:shadow-[0_0_24px_rgba(168,85,247,0.35)] cursor-default">
            <Sparkles className="size-3.5 text-cyan-400 transition-transform group-hover/header-badge:rotate-12" />
            <span className="relative z-10">ابدأ الآن</span>
            <span className="relative z-10 text-[#FFFFFF]">·</span>
            <span className="relative z-10">استشارة ودراسة فنية مجانية</span>
          </div>

          <h2 className="font-kufi text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#FFFFFF] drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
            جاهز لتحويل فكرتك إلى واقع رقمي مبهر؟
          </h2>

          <p className="font-tajawal text-xs sm:text-base text-[#FFFFFF] font-medium max-w-xl mx-auto leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
            املأ نموذج المشروع وسنقوم بدراسة متطلباتك والرد عليك بعرض سعر مخصص في أقل من 24 ساعة.
          </p>
        </div>

        {/* Main Form Card with reactive multi-color border & glow */}
        <MagicCard
          className="contact-form-card rounded-3xl [--color-background:#111116] [--color-border:rgba(255,255,255,0.08)] overflow-hidden break-words [word-wrap:break-word] shadow-2xl shadow-purple-950/40"
          gradientFrom="#00F0FF"
          gradientTo="#EC4899"
          gradientColor="#8B5CF6"
          gradientSize={360}
          gradientOpacity={0.16}
        >
          <div className="relative p-4 sm:p-8 lg:p-10 space-y-6">
            {/* Top Bar inside Card: Subtitle + Compact WhatsApp button on the corner */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="flex size-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-kufi text-xs sm:text-sm font-bold text-white">
                  نموذج طلب مشروع جديد ومخصص
                </span>
              </div>

              {/* Compact, site-themed button on the corner (Requirement 3) */}
              <button
                type="button"
                onClick={() => setIsWhatsAppModalOpen(true)}
                className="group/wa-corner inline-flex items-center gap-2 rounded-xl border border-purple-500/40 bg-gradient-to-l from-purple-950/40 via-[#12111B] to-cyan-950/40 px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-purple-950/40 hover:border-cyan-400/60 hover:shadow-cyan-950/30 transition-all cursor-pointer self-start sm:self-auto"
                title="تواصل مباشر مع Fast-Code"
              >
                <div className="flex size-5 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
                  <MessageCircle className="size-3.5" />
                </div>
                <span className="bg-gradient-to-l from-cyan-200 via-white to-purple-200 bg-clip-text text-transparent">
                  تواصل مباشر عبر واتساب
                </span>
              </button>
            </div>

            {isSubmitted ? (
              /* Success State */
              <div className="text-center py-10 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="relative size-16 sm:size-20 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center shadow-[0_0_35px_rgba(16,185,129,0.4)]">
                  <CheckCircle2 className="size-9 sm:size-11" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-kufi text-2xl sm:text-3xl font-extrabold text-white">
                    تم استلام طلبك بنجاح!
                  </h3>
                  <p className="font-tajawal text-sm sm:text-base text-white/90 max-w-lg mx-auto leading-relaxed">
                    شكراً لتواصلك يا <strong className="text-white">{name}</strong>. تم استلام كافة تفاصيل مشروعك، وسيتواصل معك فريقنا الهندسي على الرقم{' '}
                    <span dir="ltr" className="font-bold text-cyan-300">
                      {fullWhatsAppNumber}
                    </span>{' '}
                    خلال وقت قصير.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      `مرحباً فريق Fast-Code! قمت بإرسال طلب مشروع: ${projectName || projectType}.\nالاسم: ${name}\nرقمي: ${fullWhatsAppNumber}\nنوع الطلب: ${requestType}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-l from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-900/40 cursor-pointer"
                  >
                    <MessageCircle className="size-4" />
                    <span>تأكيد المتابعة عبر الواتساب فوراً</span>
                  </a>

                  <button
                    onClick={handleResetForm}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold transition-colors border border-white/10 cursor-pointer"
                  >
                    إرسال طلب مشروع آخر
                  </button>
                </div>
              </div>
            ) : (
              /* Main Form UI */
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                {errorMessage && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/15 p-3.5 text-xs font-medium text-rose-300">
                    <AlertCircle className="size-4 shrink-0 text-rose-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* 1 & 2: Name & WhatsApp */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* 1. Full Name */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="name" className="block text-xs font-semibold text-[#FFFFFF]">
                      1. الاسم الكامل <span className="text-rose-400">*</span>
                    </label>
                    <div className="group/field relative rounded-2xl transition-all duration-300">
                      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-0 blur-md transition-opacity duration-300 group-hover/field:opacity-65 group-focus-within/field:opacity-85" />
                      <div className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-cyan-400/70 via-purple-400/70 to-pink-400/70 opacity-0 transition-opacity duration-300 group-hover/field:opacity-80 group-focus-within/field:opacity-100" />
                      <div className="relative rounded-2xl bg-[#0c0c11]">
                        <input
                          id="name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="مثال: أحمد عبد الله"
                          className="w-full bg-transparent border border-white/10 group-hover/field:border-transparent group-focus-within/field:border-transparent rounded-2xl px-3.5 py-3 text-xs sm:text-sm text-[#FFFFFF] placeholder-zinc-500 focus:outline-none transition-all font-tajawal"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 2. WhatsApp Number (Country Code + 09...) */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="phoneNumber" className="block text-xs font-semibold text-[#FFFFFF]">
                      2. رقم الواتساب <span className="text-rose-400">*</span>
                    </label>
                    <div className="group/field relative rounded-2xl transition-all duration-300">
                      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-0 blur-md transition-opacity duration-300 group-hover/field:opacity-65 group-focus-within/field:opacity-85" />
                      <div className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-cyan-400/70 via-purple-400/70 to-pink-400/70 opacity-0 transition-opacity duration-300 group-hover/field:opacity-80 group-focus-within/field:opacity-100" />
                      <div className="relative flex items-center rounded-2xl bg-[#0c0c11] border border-white/10 group-hover/field:border-transparent group-focus-within/field:border-transparent overflow-hidden">
                        {/* Country code selector */}
                        <select
                          value={countryCode}
                          onChange={(e) => {
                            setCountryCode(e.target.value);
                            const matched = COUNTRY_CODES.find((c) => c.code === e.target.value);
                            if (matched && (!phoneNumber || phoneNumber === '09')) {
                              setPhoneNumber(matched.defaultPhone);
                            }
                          }}
                          className="h-full bg-white/[0.04] border-l border-white/10 px-2.5 py-3 text-xs font-mono font-bold text-cyan-300 focus:outline-none cursor-pointer"
                        >
                          {COUNTRY_CODES.map((c) => (
                            <option key={c.code} value={c.code} className="bg-zinc-900 text-white">
                              {c.label}
                            </option>
                          ))}
                        </select>

                        {/* Phone input with default 09 */}
                        <input
                          id="phoneNumber"
                          type="tel"
                          dir="ltr"
                          required
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="09xxxxxxxx"
                          className="w-full bg-transparent px-3.5 py-3 text-xs sm:text-sm text-[#FFFFFF] placeholder-zinc-500 focus:outline-none font-mono text-right"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3 & 4: Project Name FIRST, then Project Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* 3. Project Name */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="projectName" className="block text-xs font-semibold text-[#FFFFFF]">
                      3. اسم المشروع
                    </label>
                    <div className="group/field relative rounded-2xl transition-all duration-300">
                      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-0 blur-md transition-opacity duration-300 group-hover/field:opacity-65 group-focus-within/field:opacity-85" />
                      <div className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-cyan-400/70 via-purple-400/70 to-pink-400/70 opacity-0 transition-opacity duration-300 group-hover/field:opacity-80 group-focus-within/field:opacity-100" />
                      <div className="relative rounded-2xl bg-[#0c0c11]">
                        <input
                          id="projectName"
                          type="text"
                          value={projectName}
                          onChange={(e) => setProjectName(e.target.value)}
                          placeholder="مثال: كافيه الياسمين / مركز الشفاء"
                          className="w-full bg-transparent border border-white/10 group-hover/field:border-transparent group-focus-within/field:border-transparent rounded-2xl px-3.5 py-3 text-xs sm:text-sm text-[#FFFFFF] placeholder-zinc-500 focus:outline-none transition-all font-tajawal"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 4. Project Type */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="projectType" className="block text-xs font-semibold text-[#FFFFFF]">
                      4. نوع المشروع وتخصصه
                    </label>
                    <div className="group/field relative rounded-2xl transition-all duration-300">
                      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-0 blur-md transition-opacity duration-300 group-hover/field:opacity-65 group-focus-within/field:opacity-85" />
                      <div className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-cyan-400/70 via-purple-400/70 to-pink-400/70 opacity-0 transition-opacity duration-300 group-hover/field:opacity-80 group-focus-within/field:opacity-100" />
                      <div className="relative rounded-2xl bg-[#0c0c11]">
                        <input
                          id="projectType"
                          type="text"
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          placeholder="مثال: مطعم، مدرسة، عيادة، متجر..."
                          className="w-full bg-transparent border border-white/10 group-hover/field:border-transparent group-focus-within/field:border-transparent rounded-2xl px-3.5 py-3 text-xs sm:text-sm text-[#FFFFFF] placeholder-zinc-500 focus:outline-none transition-all font-tajawal"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. Logo Upload (Compact & Proportionate) */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#FFFFFF]">
                    5. رفع صورة اللوجو (اختياري)
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />

                  {logoBase64 ? (
                    <div className="flex items-center justify-between rounded-2xl border border-cyan-500/30 bg-cyan-950/15 px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-xl border border-white/20 bg-black/60 p-1 overflow-hidden flex items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={logoBase64}
                            alt="معاينة الشعار"
                            loading="lazy"
                            decoding="async"
                            className="size-full object-contain"
                          />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white truncate max-w-[200px] sm:max-w-xs font-tajawal">
                            {logoFileName || 'شعار المشروع'}
                          </p>
                          <p className="text-[10px] text-cyan-300 font-tajawal">تم إرفاق الشعار بنجاح</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleRemoveLogo}
                        className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
                        title="إزالة اللوجو"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="group/upload flex w-full items-center justify-between gap-3 rounded-2xl border border-dashed border-white/20 bg-[#0c0c11] px-4 py-3 text-right transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-950/10 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400 transition-transform group-hover/upload:-translate-y-0.5">
                          <Upload className="size-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#FFFFFF] font-tajawal">
                            اضغط لاختيار صورة اللوجو أو الشعار
                          </span>
                          <span className="block text-[11px] text-zinc-400 font-tajawal">
                            PNG, JPG, WebP أو SVG (حتى 5 ميغابايت)
                          </span>
                        </div>
                      </div>
                      <span className="hidden sm:inline-flex rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-zinc-300 group-hover/upload:border-cyan-400/40 group-hover/upload:text-white transition-colors">
                        استعراض الملفات
                      </span>
                    </button>
                  )}
                </div>

                {/* 6. Social Media Links (Balanced Spacious Grid matching 2-col geometry) */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#FFFFFF]">
                    6. روابط التواصل الاجتماعي (اختيارية)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    {/* Facebook */}
                    <div className="group/field relative rounded-2xl transition-all duration-300">
                      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500/50 via-cyan-400/40 to-purple-500/40 opacity-0 blur-md transition-opacity duration-300 group-hover/field:opacity-50 group-focus-within/field:opacity-75" />
                      <div className="relative flex items-center rounded-2xl border border-white/10 bg-[#0c0c11] px-3.5 py-3 text-xs sm:text-sm text-white group-focus-within/field:border-blue-400/60 transition-colors">
                        <Facebook className="size-4 text-blue-400 shrink-0 ml-2.5" />
                        <input
                          type="text"
                          value={facebook}
                          onChange={(e) => setFacebook(e.target.value)}
                          placeholder="رابط صفحة الفيسبوك"
                          className="w-full bg-transparent placeholder-zinc-500 focus:outline-none text-xs sm:text-sm font-tajawal"
                        />
                      </div>
                    </div>

                    {/* Instagram */}
                    <div className="group/field relative rounded-2xl transition-all duration-300">
                      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-pink-500/50 via-purple-500/40 to-amber-400/40 opacity-0 blur-md transition-opacity duration-300 group-hover/field:opacity-50 group-focus-within/field:opacity-75" />
                      <div className="relative flex items-center rounded-2xl border border-white/10 bg-[#0c0c11] px-3.5 py-3 text-xs sm:text-sm text-white group-focus-within/field:border-pink-400/60 transition-colors">
                        <Instagram className="size-4 text-pink-400 shrink-0 ml-2.5" />
                        <input
                          type="text"
                          value={instagram}
                          onChange={(e) => setInstagram(e.target.value)}
                          placeholder="رابط حساب الإنستغرام"
                          className="w-full bg-transparent placeholder-zinc-500 focus:outline-none text-xs sm:text-sm font-tajawal"
                        />
                      </div>
                    </div>

                    {/* Telegram (Full balanced width below to avoid cramping) */}
                    <div className="group/field relative rounded-2xl transition-all duration-300 sm:col-span-2">
                      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400/50 via-blue-500/40 to-purple-500/40 opacity-0 blur-md transition-opacity duration-300 group-hover/field:opacity-50 group-focus-within/field:opacity-75" />
                      <div className="relative flex items-center rounded-2xl border border-white/10 bg-[#0c0c11] px-3.5 py-3 text-xs sm:text-sm text-white group-focus-within/field:border-cyan-400/60 transition-colors">
                        <Send className="size-4 text-cyan-400 shrink-0 ml-2.5" />
                        <input
                          type="text"
                          value={telegram}
                          onChange={(e) => setTelegram(e.target.value)}
                          placeholder="معرف أو رابط التليغرام (مثال: @username)"
                          className="w-full bg-transparent placeholder-zinc-500 focus:outline-none text-xs sm:text-sm font-tajawal"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 7. Request Type (Multiple choice) */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#FFFFFF]">
                    7. نوع الطلب <span className="text-rose-400">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    {(
                      [
                        { type: 'موقع إنترنت', icon: Globe, label: 'موقع إنترنت' },
                        { type: 'تطبيق جوال', icon: Smartphone, label: 'تطبيق جوال' },
                        { type: 'موقع وتطبيق معاً', icon: Layers, label: 'موقع وتطبيق معاً' },
                      ] as const
                    ).map((item) => {
                      const Icon = item.icon;
                      const isSelected = requestType === item.type;
                      return (
                        <button
                          key={item.type}
                          type="button"
                          onClick={() => setRequestType(item.type)}
                          className={`flex flex-col sm:flex-row items-center justify-center gap-2 rounded-2xl border p-3 text-center transition-all cursor-pointer ${
                            isSelected
                              ? 'border-purple-400/80 bg-purple-600/25 text-white shadow-lg shadow-purple-950/40'
                              : 'border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/20 hover:bg-white/[0.04]'
                          }`}
                        >
                          <Icon className={`size-4 ${isSelected ? 'text-cyan-300' : 'text-zinc-400'}`} />
                          <span className="text-xs font-bold font-tajawal">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ========================================================
                   8. PROJECT DESCRIPTION WITH INTEGRATED VOICE RECORDER
                   (Requirement 4: دمج تسجيل الصوت مع وصف المشروع)
                   ======================================================== */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="description" className="block text-xs font-semibold text-[#FFFFFF]">
                      8. وصف وتفاصيل المشروع
                    </label>

                    <div className="flex items-center gap-2">
                      {/* Prominent Voice Record Button inside description header */}
                      {!isRecording && !voiceAudioBase64 && (
                        <button
                          type="button"
                          onClick={startRecording}
                          className="group/mic inline-flex items-center gap-1.5 rounded-xl border border-purple-500/40 bg-purple-600/20 hover:bg-purple-600/35 px-3 py-1 text-xs font-bold text-purple-200 transition-all shadow-md shadow-purple-950/40 cursor-pointer hover:border-cyan-400"
                          title="تسجيل رسالة صوتية للمشروع"
                        >
                          <Mic className="size-3.5 text-cyan-300 transition-transform group-hover/mic:scale-110" />
                          <span>تسجيل صوتي</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Tooltip / Hint when focused (Requirement 4) */}
                  {isDescriptionFocused && !voiceAudioBase64 && !isRecording && (
                    <div className="flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-950/30 px-3.5 py-2 text-xs text-cyan-200 animate-in fade-in slide-in-from-top-1">
                      <Volume2 className="size-3.5 text-cyan-300 shrink-0" />
                      <span className="font-tajawal">يمكنك تسجيل رسالة صوتية لشرح التفاصيل بسهولة بدلاً من الكتابة.</span>
                    </div>
                  )}

                  {permissionError && (
                    <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                      <AlertCircle className="size-4 shrink-0 text-rose-400" />
                      <span>{permissionError}</span>
                    </div>
                  )}

                  {/* Active Recording Indicator Bar with Stop Button (Requirement 4) */}
                  {isRecording && (
                    <div className="flex items-center justify-between rounded-xl border border-rose-500/40 bg-gradient-to-r from-rose-950/50 via-[#140F18] to-purple-950/40 px-4 py-2.5 shadow-lg animate-in fade-in">
                      <div className="flex items-center gap-2.5">
                        <span className="relative flex size-3">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-rose-400 opacity-75" />
                          <span className="relative inline-flex size-3 rounded-full bg-rose-500" />
                        </span>
                        <span className="font-mono text-xs font-bold text-rose-300">
                          {formatAudioTime(recordingDuration)}
                        </span>
                        <span className="text-xs text-white/90 font-tajawal">
                          جارٍ تسجيل صوتك... تحدث بوضوح
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={stopRecording}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 px-3 py-1.5 text-xs font-bold text-white shadow-md transition-all cursor-pointer"
                      >
                        <Square className="size-3 fill-current" />
                        <span>إيقاف التسجيل</span>
                      </button>
                    </div>
                  )}

                  {/* Textarea container */}
                  <div className="group/field relative rounded-2xl transition-all duration-300">
                    <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-0 blur-md transition-opacity duration-300 group-hover/field:opacity-65 group-focus-within/field:opacity-85" />
                    <div className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-cyan-400/70 via-purple-400/70 to-pink-400/70 opacity-0 transition-opacity duration-300 group-hover/field:opacity-80 group-focus-within/field:opacity-100" />
                    <div className="relative rounded-2xl bg-[#0c0c11]">
                      <textarea
                        id="description"
                        rows={4}
                        value={projectDescription}
                        onFocus={() => setIsDescriptionFocused(true)}
                        onBlur={() => setIsDescriptionFocused(false)}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        placeholder="صف فكرة موقعك أو تطبيقك، الميزات المطلوبة، الصفحات، والوقت المستهدف للإطلاق..."
                        className="w-full bg-transparent border border-white/10 group-hover/field:border-transparent group-focus-within/field:border-transparent rounded-2xl p-3.5 sm:p-4 text-xs sm:text-sm text-[#FFFFFF] placeholder-zinc-500 focus:outline-none transition-all resize-none leading-relaxed font-tajawal"
                      />
                    </div>
                  </div>

                  {/* Audio Player State if recorded (Requirement 4: أزرار حذف وإعادة تسجيل) */}
                  {voiceAudioBase64 && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-purple-500/30 bg-[#0E0E18] p-3 shadow-lg">
                      <div className="flex items-center gap-2.5">
                        <Volume2 className="size-4 text-purple-400 shrink-0" />
                        <audio
                          src={voiceAudioBase64}
                          controls
                          className="h-7 w-48 sm:w-60 filter invert hue-rotate-180 brightness-150"
                        />
                        <span className="text-[11px] font-mono font-bold text-cyan-300">
                          ({formatAudioTime(voiceDuration)})
                        </span>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        <button
                          type="button"
                          onClick={startRecording}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 hover:bg-purple-600/20 px-2.5 py-1 text-xs text-white transition-all cursor-pointer"
                          title="إعادة التسجيل"
                        >
                          <RotateCcw className="size-3 text-purple-400" />
                          <span>إعادة</span>
                        </button>
                        <button
                          type="button"
                          onClick={deleteRecording}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 px-2.5 py-1 text-xs text-rose-300 transition-all cursor-pointer"
                          title="حذف الصوت"
                        >
                          <Trash2 className="size-3" />
                          <span>حذف</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center justify-between gap-3 py-2 text-[11px] sm:text-xs text-[#FFFFFF] font-medium border-t border-white/5 font-tajawal">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-emerald-400" />
                    <span>بياناتك ومشروعك بأعلى درجات الأمان والخصوصية</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="size-4 text-cyan-400" />
                    <span>رد مباشر ودراسة فنية خلال 24 ساعة</span>
                  </div>
                </div>

                {/* ========================================================
                   PRIMARY SUBMIT ACTION BUTTON
                   ======================================================== */}
                <div className="pt-2">
                  <div className="group/btn relative w-full">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 opacity-60 blur-lg transition-all duration-300 group-hover/btn:opacity-90 group-hover/btn:blur-xl group-active/btn:opacity-100"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="relative w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-kufi font-bold text-sm sm:text-base shadow-xl shadow-purple-900/50 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>جارٍ إرسال طلبك...</span>
                      ) : (
                        <>
                          <span>إرسال طلب المشروع</span>
                          <ArrowLeft className="size-4 transition-transform group-hover/btn:-translate-x-1" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </MagicCard>
      </div>
    </section>
  );
}
