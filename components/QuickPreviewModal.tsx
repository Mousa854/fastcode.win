'use client';

import React, { useEffect, useState } from 'react';
import { Project } from '@/data/projects';
import {
  X,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Sparkles,
  Zap,
  Code2,
  Send,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuickPreviewModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestSimilar: (project: Project) => void;
}

export default function QuickPreviewModal({
  project,
  isOpen,
  onClose,
  onRequestSimilar,
}: QuickPreviewModalProps) {
  const [demoState, setDemoState] = useState<string>('ready');
  const [interactiveInput, setInteractiveInput] = useState<string>('');
  const [chatReplies, setChatReplies] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: 'أهلاً بك! كيف يمكنني مساعدتك اليوم في استكشاف هذا النظام الذكي؟' },
  ]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const handleSimulatedChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interactiveInput.trim()) return;
    const userText = interactiveInput;
    setInteractiveInput('');
    setChatReplies((prev) => [
      ...prev,
      { sender: 'user', text: userText },
      {
        sender: 'ai',
        text: `تم استلام استفسارك: "${userText}". يتميز نظامنا بالرد الفوري بدقة فائقة وأتمتة كاملة لخدمة العملاء.`,
      },
    ]);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 flex h-[100dvh] w-full flex-col overflow-hidden rounded-none border border-white/15 bg-[#121214] shadow-2xl sm:h-auto sm:max-h-[90svh] sm:max-w-4xl sm:rounded-3xl"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/60 px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-purple-800/40 bg-purple-950/70 px-3 py-1 text-xs font-semibold text-purple-300">
                {project.category}
              </span>
              <span className="hidden font-mono text-xs text-white sm:inline">
                {project.clientType}
              </span>
            </div>

            <button
              onClick={onClose}
              className="flex size-11 cursor-pointer items-center justify-center rounded-xl bg-white/5 text-white transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              aria-label="إغلاق النافذة"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="space-y-6 overflow-y-auto overscroll-contain p-4 sm:p-6">
            {/* Title & Quick Summary */}
            <div className="space-y-2">
              <h2 className="font-kufi text-2xl font-extrabold text-white sm:text-3xl">
                {project.title}
              </h2>
              <p className="font-cairo text-sm leading-relaxed text-white sm:text-base">
                {project.subtitle}
              </p>
            </div>

            {/* Interactive Simulated Preview Panel */}
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/60 shadow-inner">
              {/* Browser-style address bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/80 px-4 py-2.5 text-xs text-white">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-rose-500/80" />
                  <span className="size-2.5 rounded-full bg-amber-500/80" />
                  <span className="size-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex min-w-0 max-w-[180px] items-center gap-2 rounded-md border border-white/5 bg-black/40 px-3 py-1 font-mono text-[11px] text-white sm:max-w-none">
                  <span className="font-bold text-emerald-400">https://</span>
                  <span className="truncate">{project.id}.fastcode.live</span>
                </div>
                <div className="hidden items-center gap-2 sm:flex">
                  <span className="rounded border border-cyan-800/50 bg-cyan-950/70 px-2 py-0.5 text-[10px] text-cyan-300">
                    Live Simulator
                  </span>
                </div>
              </div>

              {/* Dynamic Interactive Demo Body based on Project Type */}
              <div className="flex min-h-[260px] flex-col justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-5 sm:p-7">
                {project.category === 'متاجر إلكترونية' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="size-5 text-cyan-400" />
                        <span className="text-sm font-bold text-white">سلة المشتريات الذكية والتوصيات</span>
                      </div>
                      <span className="font-mono text-xs text-emerald-400">الدفع الفوري متاح</span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-right">
                        <span className="block text-xs text-white">سماعات احترافية</span>
                        <span className="font-mono text-sm font-bold text-white">499 ر.س</span>
                        <button
                          onClick={() => setDemoState('item1')}
                          className="mt-2 flex min-h-11 w-full items-center justify-center rounded border border-cyan-500/40 bg-cyan-600/30 text-xs text-cyan-200 hover:bg-cyan-600/50"
                        >
                          {demoState === 'item1' ? '✓ تم الإضافة' : '+ أضف للسلة'}
                        </button>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-right">
                        <span className="block text-xs text-white">ساعة ذكية AI</span>
                        <span className="font-mono text-sm font-bold text-white">850 ر.س</span>
                        <button
                          onClick={() => setDemoState('item2')}
                          className="mt-2 flex min-h-11 w-full items-center justify-center rounded border border-cyan-500/40 bg-cyan-600/30 text-xs text-cyan-200 hover:bg-cyan-600/50"
                        >
                          {demoState === 'item2' ? '✓ تم الإضافة' : '+ أضف للسلة'}
                        </button>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-right">
                        <span className="block text-xs text-white">قلم رقمي تفاعلي</span>
                        <span className="font-mono text-sm font-bold text-white">299 ر.س</span>
                        <button
                          onClick={() => setDemoState('item3')}
                          className="mt-2 flex min-h-11 w-full items-center justify-center rounded border border-cyan-500/40 bg-cyan-600/30 text-xs text-cyan-200 hover:bg-cyan-600/50"
                        >
                          {demoState === 'item3' ? '✓ تم الإضافة' : '+ أضف للسلة'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {project.category === 'لوحات تحكم' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="size-5 text-blue-400" />
                        <span className="text-sm font-bold text-white">مؤشرات الأداء اللحظية (Live Stream)</span>
                      </div>
                      <span className="font-mono text-xs text-blue-400">تحديث كل 1 ثانية</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                        <span className="block text-[11px] text-white">المستخدمين النشطين</span>
                        <span className="font-mono text-lg font-bold text-white">1,842</span>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                        <span className="block text-[11px] text-white">الإيراد اليومي</span>
                        <span className="font-mono text-lg font-bold text-emerald-400">24,500 ر.س</span>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                        <span className="block text-[11px] text-white">معدل التحويل</span>
                        <span className="font-mono text-lg font-bold text-cyan-400">4.8%</span>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                        <span className="block text-[11px] text-white">زمن الاستجابة</span>
                        <span className="font-mono text-lg font-bold text-purple-400">18ms</span>
                      </div>
                    </div>
                  </div>
                )}

                {project.category === 'تطبيقات ذكاء اصطناعي' && (
                  <div className="space-y-3">
                    <div className="max-h-36 space-y-2 overflow-y-auto pr-1">
                      {chatReplies.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[85%] rounded-xl p-2.5 text-xs ${
                              msg.sender === 'user'
                                ? 'rounded-br-xs bg-purple-600 text-white'
                                : 'rounded-bl-xs border border-white/10 bg-zinc-800 text-white'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSimulatedChatSubmit} className="flex gap-2">
                      <input
                        type="text"
                        value={interactiveInput}
                        onChange={(e) => setInteractiveInput(e.target.value)}
                        placeholder="جرب إرسال سؤال للوكيل الذكي..."
                        className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder-zinc-500 focus:border-purple-400 focus:outline-none sm:text-sm"
                      />
                      <button
                        type="submit"
                        className="flex size-11 items-center justify-center rounded-xl bg-purple-600 text-white transition-colors hover:bg-purple-500"
                        aria-label="إرسال"
                      >
                        <Send className="size-4" />
                      </button>
                    </form>
                  </div>
                )}

                {project.category === 'مواقع شركات' && (
                  <div className="space-y-4">
                    <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-4 text-right">
                      <span className="block text-xs font-bold text-purple-400">جلسة استشارية استراتيجية</span>
                      <h4 className="text-sm font-bold text-white">حجز اجتماع فوري مع خبراء التطوير المؤسسي</h4>
                      <p className="text-xs text-white">
                        الربط التلقائي يضمن توافق المواعيد بدون تضارب مع إرسال رابط Google Meet تلقائياً.
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs text-white">
                      <span>✓ متوفر 5 مقاعد استشارية هذا الأسبوع</span>
                      <span className="font-mono text-cyan-400">متزامن 100%</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Deep Description & Features */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Left Column: Full Description & Metrics */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-kufi text-base font-bold text-white">
                  <Code2 className="size-4 text-cyan-400" />
                  <span>عن المشروع والحل البرمجي</span>
                </h3>
                <p className="font-cairo text-xs leading-relaxed text-white sm:text-sm">
                  {project.fullDesc}
                </p>

                {/* Performance & Delivery Badges */}
                <div className="flex flex-col gap-2 pt-2 text-xs">
                  <div className="flex items-center gap-2 text-white">
                    <Zap className="size-4 text-amber-400" />
                    <span>الأداء:</span>
                    <span className="font-mono text-white">{project.metrics}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <Clock className="size-4 text-purple-400" />
                    <span>مدة التسليم المقدرة:</span>
                    <span className="font-semibold text-white">{project.deliveryTime}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Key Features */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-kufi text-base font-bold text-white">
                  <Sparkles className="size-4 text-purple-400" />
                  <span>الميزات الجوهرية المضمنة</span>
                </h3>
                <ul className="space-y-2 text-xs text-white sm:text-sm">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="space-y-2 border-t border-white/10 pt-2">
              <span className="block text-xs font-semibold text-white">التقنيات المستخدمة:</span>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 bg-zinc-900/80 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:px-6">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-white/5 hover:text-white sm:w-auto"
            >
              <ExternalLink className="size-3.5 text-cyan-400" />
              <span>معاينة الرابط الحي</span>
            </a>

            <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row">
              <button
                onClick={onClose}
                className="flex min-h-11 w-full items-center justify-center rounded-xl bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-white/10 hover:text-white sm:w-auto"
              >
                إغلاق
              </button>

              <button
                onClick={() => {
                  onRequestSimilar(project);
                }}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-purple-600/30 transition-all hover:from-purple-500 hover:to-cyan-500 active:scale-95 sm:w-auto sm:text-sm"
              >
                <span>اطلب تصميم مشابه لهذا المشروع</span>
                <ArrowLeft className="size-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
