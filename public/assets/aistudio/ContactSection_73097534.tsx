'use client';

import React, { useState, useEffect } from 'react';
import {
  Send,
  MessageCircle,
  Github,
  Linkedin,
  Mail,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { DotPattern } from '@/components/magic/dot-pattern';
import { MagicCard } from '@/components/magic/magic-card';

interface ContactSectionProps {
  prefilledDesign: string;
}

export default function ContactSection({ prefilledDesign }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [selectedDesign, setSelectedDesign] = useState(prefilledDesign || '');
  const [prevPrefilled, setPrevPrefilled] = useState(prefilledDesign);
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sync state if prefilledDesign prop updates
  if (prefilledDesign !== prevPrefilled) {
    setPrevPrefilled(prefilledDesign);
    setSelectedDesign(prefilledDesign);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('يرجى إدخال اسمك الكريم.');
      return;
    }
    if (!contactInfo.trim()) {
      setErrorMessage('يرجى تزويدنا بالبريد الإلكتروني أو رقم الواتساب للتواصل معك.');
      return;
    }

    setIsSubmitting(true);
    // Simulate high-speed submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setName('');
    setContactInfo('');
    setDetails('');
  };

  // Pre-filled WhatsApp direct message
  const whatsappText = encodeURIComponent(
    `مرحباً فريق Fast-Code! أرغب في الاستفسار عن تصميم وبرمجة مشروع ${
      selectedDesign ? `(النموذج: ${selectedDesign})` : ''
    }.`
  );

  return (
    <section id="contact" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative isolate overflow-hidden">
      <DotPattern
        width={28}
        height={28}
        className="text-white/[0.08] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]"
      />

      {/* Background Ambient Glow */}
      <div
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-t from-purple-600/15 via-cyan-500/10 to-transparent blur-[140px] rounded-full -z-10"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-purple-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>ابدأ الآن</span>
            <span className="text-zinc-500">·</span>
            <span>استشارة سريعة مجانية</span>
          </div>

          <h2 className="font-kufi text-3xl sm:text-4xl font-extrabold text-white">
            جاهز لتحويل فكرتك إلى واقع رقمي مبهر؟
          </h2>

          <p className="font-cairo text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
            املأ النموذج السريع أدناه، وسنقوم بالرد عليك بدراسة فنية وعرض سعر مخصص في أقل من 24 ساعة.
          </p>
        </div>

        {/* Main Form Card */}
        <MagicCard
          className="rounded-3xl [--color-background:#121216]"
          gradientFrom="#a855f7"
          gradientTo="#22d3ee"
          gradientOpacity={0.08}
        >
          <div className="relative p-6 sm:p-10">
          {isSubmitted ? (
            <div className="text-center py-10 space-y-5 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-kufi text-2xl font-bold text-white">
                  تم استلام طلبك بنجاح!
                </h3>
                <p className="font-cairo text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                  شكراً لتواصلك يا <strong className="text-white">{name}</strong>. سيقوم مهندس تطوير Fast-Code بمراجعة متطلباتك والتواصل معك عبر ({contactInfo}) في غضون ساعات قليلة.
                </p>
              </div>

              {/* Direct WhatsApp follow-up */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://wa.me/966500000000?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-900/30"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>تواصل فوري عبر الواتساب الآن</span>
                </a>

                <button
                  onClick={handleResetForm}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white text-xs font-medium transition-colors"
                >
                  إرسال استفسار جديد
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-medium">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-xs font-semibold text-zinc-300">
                    الاسم الكامل <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: أحمد عبد الله"
                    className="w-full bg-black/40 border border-white/10 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none transition-all"
                  />
                </div>

                {/* Email or WhatsApp */}
                <div className="space-y-2">
                  <label htmlFor="contactInfo" className="block text-xs font-semibold text-zinc-300">
                    البريد الإلكتروني أو رقم الواتساب <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contactInfo"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="example@email.com أو 05xxxxxxxx"
                    className="w-full bg-black/40 border border-white/10 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none transition-all dir-ltr text-right"
                  />
                </div>
              </div>

              {/* Selected Design (Auto-filled or selectable) */}
              <div className="space-y-2">
                <label htmlFor="selectedDesign" className="block text-xs font-semibold text-zinc-300">
                  التصميم أو النموذج المختار (اختياري)
                </label>
                <div className="relative">
                  <select
                    id="selectedDesign"
                    value={selectedDesign}
                    onChange={(e) => setSelectedDesign(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none appearance-none transition-all cursor-pointer"
                  >
                    <option value="" className="bg-zinc-900 text-zinc-400">
                      -- اختر قالباً أو نموذجاً محدداً (أو اتركه لتصميم مخصص جديد) --
                    </option>
                    {PROJECTS.map((p) => (
                      <option key={p.id} value={p.title} className="bg-zinc-900 text-white">
                        {p.title} ({p.category})
                      </option>
                    ))}
                    <option value="تصميم مخصص بالكامل" className="bg-zinc-900 text-white">
                      💡 فكرة مخصصة جديدة من الصفر
                    </option>
                  </select>
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-2">
                <label htmlFor="details" className="block text-xs font-semibold text-zinc-300">
                  تفاصيل المشروع ومتطلباتك
                </label>
                <textarea
                  id="details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="صف فكرة موقعك أو تطبيقك، الميزات المطلوبة، والوقت المستهدف للإطلاق..."
                  className="w-full bg-black/40 border border-white/10 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-xl p-4 text-sm text-white placeholder-zinc-500 focus:outline-none transition-all resize-none leading-relaxed"
                />
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-2 text-xs text-zinc-400 border-t border-white/5">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>بياناتك محمية ولن تتم مشاركتها أبداً</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>رد مباشر خلال 24 ساعة كحد أقصى</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="animate-pulse-glow w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-purple-600/30 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:animate-none"
              >
                {isSubmitting ? (
                  <span>جارٍ إرسال طلبك...</span>
                ) : (
                  <>
                    <span>إرسال طلب المشروع الآن</span>
                    <ArrowLeft className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
          </div>
        </MagicCard>

        {/* Direct Channels & Social Connects */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs sm:text-sm text-zinc-400">
          <span className="font-semibold text-zinc-300">أو تواصل معي مباشرة عبر القنوات الرسمية:</span>

          <div className="flex items-center gap-3">
            {/* WhatsApp */}
            <a
              href={`https://wa.me/966500000000?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 text-zinc-300 hover:text-emerald-400 transition-all flex items-center gap-2"
              title="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 text-zinc-300 hover:text-white transition-all flex items-center gap-2"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/40 text-zinc-300 hover:text-blue-400 transition-all flex items-center gap-2"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>

            {/* Email */}
            <a
              href="mailto:contact@fastcode.dev"
              className="p-3 rounded-xl bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/40 text-zinc-300 hover:text-purple-400 transition-all flex items-center gap-2"
              title="البريد الإلكتروني"
            >
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
